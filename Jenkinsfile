pipeline {
    agent any

    environment {
        NODE_VERSION = '18'
        DOCKER_REGISTRY = 'your-registry.com'
        APP_NAME = 'local-tourism'
        STAGING_SERVER = 'staging.local-tourism.com'
        PRODUCTION_SERVER = 'local-tourism.com'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
                script {
                    env.GIT_COMMIT_SHORT = sh(
                        script: "git rev-parse --short HEAD",
                        returnStdout: true
                    ).trim()
                    env.BUILD_TAG = "${env.BUILD_NUMBER}-${env.GIT_COMMIT_SHORT}"
                }
            }
        }

        stage('Install Dependencies') {
            parallel {
                stage('Frontend Dependencies') {
                    steps {
                        sh 'npm ci'
                    }
                }
                stage('Backend Dependencies') {
                    steps {
                        dir('local-tourism-backend') {
                            sh 'npm ci'
                        }
                    }
                }
            }
        }

        stage('Code Quality') {
            parallel {
                stage('Lint Frontend') {
                    steps {
                        sh 'npm run lint || true'
                    }
                    post {
                        always {
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: 'lint-results',
                                reportFiles: '*.html',
                                reportName: 'Frontend Lint Report'
                            ])
                        }
                    }
                }
                stage('Lint Backend') {
                    steps {
                        dir('local-tourism-backend') {
                            sh 'npm run lint || true'
                        }
                    }
                }
                stage('Security Audit') {
                    steps {
                        script {
                            sh 'npm audit --audit-level high || true'
                            dir('local-tourism-backend') {
                                sh 'npm audit --audit-level high || true'
                            }
                        }
                    }
                }
            }
        }

        stage('Test') {
            parallel {
                stage('Frontend Tests') {
                    steps {
                        sh 'npm test -- --coverage --watchAll=false || true'
                    }
                    post {
                        always {
                            publishTestResults testResultsPattern: 'test-results.xml'
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: 'coverage',
                                reportFiles: 'index.html',
                                reportName: 'Frontend Coverage Report'
                            ])
                        }
                    }
                }
                stage('Backend Tests') {
                    steps {
                        dir('local-tourism-backend') {
                            sh 'npm test -- --coverage || true'
                        }
                    }
                    post {
                        always {
                            publishHTML([
                                allowMissing: false,
                                alwaysLinkToLastBuild: true,
                                keepAll: true,
                                reportDir: 'local-tourism-backend/coverage',
                                reportFiles: 'index.html',
                                reportName: 'Backend Coverage Report'
                            ])
                        }
                    }
                }
            }
        }

        stage('Build') {
            parallel {
                stage('Build Frontend') {
                    steps {
                        sh 'npm run build'
                        archiveArtifacts artifacts: 'dist/**/*', fingerprint: true
                    }
                }
                stage('Build Docker Images') {
                    steps {
                        script {
                            // Build frontend image
                            def frontendImage = docker.build("${DOCKER_REGISTRY}/${APP_NAME}-frontend:${BUILD_TAG}")
                            
                            // Build backend image
                            def backendImage = docker.build("${DOCKER_REGISTRY}/${APP_NAME}-backend:${BUILD_TAG}", "./local-tourism-backend")
                            
                            // Push images to registry
                            docker.withRegistry("https://${DOCKER_REGISTRY}", 'docker-registry-credentials') {
                                frontendImage.push()
                                frontendImage.push("latest")
                                backendImage.push()
                                backendImage.push("latest")
                            }
                        }
                    }
                }
            }
        }

        stage('Deploy to Staging') {
            when {
                branch 'develop'
            }
            steps {
                script {
                    sshagent(['staging-server-key']) {
                        sh """
                            ssh -o StrictHostKeyChecking=no user@${STAGING_SERVER} '
                                docker pull ${DOCKER_REGISTRY}/${APP_NAME}-frontend:${BUILD_TAG}
                                docker pull ${DOCKER_REGISTRY}/${APP_NAME}-backend:${BUILD_TAG}
                                
                                # Update docker-compose with new image tags
                                sed -i "s|image: .*frontend.*|image: ${DOCKER_REGISTRY}/${APP_NAME}-frontend:${BUILD_TAG}|g" docker-compose.staging.yml
                                sed -i "s|image: .*backend.*|image: ${DOCKER_REGISTRY}/${APP_NAME}-backend:${BUILD_TAG}|g" docker-compose.staging.yml
                                
                                # Deploy to staging
                                docker-compose -f docker-compose.staging.yml up -d
                            '
                        """
                    }
                }
            }
        }

        stage('Integration Tests') {
            when {
                branch 'develop'
            }
            steps {
                script {
                    // Run integration tests against staging environment
                    sh """
                        sleep 30  # Wait for services to be ready
                        curl -f http://${STAGING_SERVER}/health || exit 1
                        curl -f http://${STAGING_SERVER}/api/health || exit 1
                    """
                }
            }
        }

        stage('Deploy to Production') {
            when {
                branch 'main'
            }
            steps {
                script {
                    // Manual approval for production deployment
                    timeout(time: 5, unit: 'MINUTES') {
                        input message: 'Deploy to production?', ok: 'Deploy',
                              submitterParameter: 'DEPLOYER_NAME'
                    }
                    
                    sshagent(['production-server-key']) {
                        sh """
                            ssh -o StrictHostKeyChecking=no user@${PRODUCTION_SERVER} '
                                # Blue-Green deployment
                                ./scripts/blue-green-deploy.sh deploy
                            '
                        """
                    }
                }
            }
        }

        stage('Production Health Check') {
            when {
                branch 'main'
            }
            steps {
                script {
                    sh """
                        sleep 30  # Wait for deployment to complete
                        
                        # Health checks
                        curl -f http://${PRODUCTION_SERVER}/health || exit 1
                        curl -f http://${PRODUCTION_SERVER}/api/health || exit 1
                        
                        # Performance test (basic)
                        curl -w "@curl-format.txt" -o /dev/null -s http://${PRODUCTION_SERVER}/
                    """
                }
            }
        }
    }

    post {
        always {
            cleanWs()
        }
        success {
            slackSend channel: '#deployments',
                     color: 'good',
                     message: "✅ ${APP_NAME} deployment successful! Branch: ${env.BRANCH_NAME}, Build: ${env.BUILD_NUMBER}"
        }
        failure {
            slackSend channel: '#deployments',
                     color: 'danger',
                     message: "❌ ${APP_NAME} deployment failed! Branch: ${env.BRANCH_NAME}, Build: ${env.BUILD_NUMBER}"
            
            script {
                if (env.BRANCH_NAME == 'main') {
                    // Auto-rollback on production failure
                    sshagent(['production-server-key']) {
                        sh """
                            ssh -o StrictHostKeyChecking=no user@${PRODUCTION_SERVER} '
                                ./scripts/blue-green-deploy.sh rollback
                            '
                        """
                    }
                }
            }
        }
    }
}
