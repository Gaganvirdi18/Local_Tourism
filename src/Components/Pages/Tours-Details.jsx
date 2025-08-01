import React, { useEffect, useState } from 'react';
import FavoriteButton from '../Common/FavoriteButton';
import BookingStatusIcon from '../Common/BookingStatusIcon';
import Invoice from '../Common/Invoice';
import BookingSuccessNotification from '../Common/BookingSuccessNotification';
import Reviews from '../Common/Reviews';
import { useAuth } from '../../context/AuthContext';

// These images are in public directory, so we'll use them directly in JSX
// import DestinationImage1 from '../../../public/Images/Destination-8.webp';
// import DestinationImage2 from '../../../public/Images/Destination-image-4.webp';
// import DestinationImage3 from '../../../public/Images/Destination-image-2.webp';
// import DestinationImage4 from '../../../public/Images/Destination-image-1.webp';
// import DestinationImage5 from '../../../public/Images/richmond-green-park.jpg';
// import DestinationImage6 from '../../../public/Images/david-dunlap-observatory.jpg';

import { Link, useParams } from 'react-router-dom';

function ToursDetails() {
    const { user } = useAuth();

const [userName, setUserName] = useState('');
const [userEmail, setUserEmail] = useState('');
const [bookingLoading, setBookingLoading] = useState(false);
const [bookingSuccess, setBookingSuccess] = useState('');
const [bookingError, setBookingError] = useState('');
const [showInvoice, setShowInvoice] = useState(false);
const [latestBooking, setLatestBooking] = useState(null);
const [showSuccessNotification, setShowSuccessNotification] = useState(false);

    const { id } = useParams();
    const [tour, setTour] = useState(null);
    const [loading, setLoading] = useState(true);

    // For gallery images
    const images = [
        "/Images/Destination-8.webp",
        "/Images/Destination-image-4.webp",
        "/Images/Destination-image-2.webp",
        "/Images/Destination-image-1.webp",
        "/Images/richmond-green-park.jpg",
        "/Images/david-dunlap-observatory.jpg"
    ];
    const [_mainImage, setMainImage] = useState(images[0]);

    // Booking modal state
    const [adultCount, setAdultCount] = useState(1);
    const [childCount, setChildCount] = useState(1);

    // Fetch tour details from backend
    useEffect(() => {
        fetch(`http://localhost:5000/api/destinations/${id}`)
            .then(res => res.json())
            .then(data => {
                setTour(data);
                setLoading(false);
            })
            .catch(() => setLoading(false));
    }, [id]);

    if (loading) return <p>Loading...</p>;
    if (!tour) return <p>Tour not found</p>;

    // Price calculation
    const priceAdult = parseInt(tour.price?.replace(/\D/g, "")) || 0;
    const priceChild = parseInt(tour.price?.replace(/\D/g, "")) || 0;
    const adultTotal = priceAdult * adultCount;
    const childTotal = priceChild * childCount;
    const total = adultTotal + childTotal;

    const handleBooking = async (e) => {
    e.preventDefault();
    setBookingLoading(true);
    setBookingSuccess('');
    setBookingError('');
    try {
        const res = await fetch('http://localhost:5000/api/bookings', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({
                tourId: tour.id,
                tourName: tour.name,
                userName,
                userEmail,
                adults: adultCount,
                children: childCount,
                total
            })
        });
        const data = await res.json();
        if (res.ok) {
            setBookingSuccess('Booking successful!');
            setLatestBooking(data.booking);
            setShowSuccessNotification(true);
            setUserName('');
            setUserEmail('');
            // Close the booking modal
            const modal = document.getElementById('bookingModal');
            const bootstrapModal = window.bootstrap?.Modal?.getInstance(modal);
            if (bootstrapModal) {
                bootstrapModal.hide();
            }
            // Auto-hide notification after 5 seconds
            setTimeout(() => setShowSuccessNotification(false), 5000);
        } else {
            setBookingError(data.message || 'Booking failed');
        }
    } catch {
        setBookingError('Booking failed');
    }
    setBookingLoading(false);
};

    return (
        <>
            {/* Page Section */}
            <div className="section-banner w-100">
                <div className="container">
                    <div className="section-banner-content">
                        <h2>{tour.name}</h2>
                        <ul>
                            <li>
                                <Link to="/">Home</Link> &nbsp;
                            </li>
                            <li>
                                <i className="bi bi-gear fs-6 pe-2"></i>
                                Trip Details
                            </li>
                        </ul>
                    </div>
                </div>
            </div>
            <div className="destination-container">
                <div className="container my-5">
                    <div className="row g-4 destination-top">
                        <div className="col-lg-2 d-flex flex-column gap-2 h-100 destination-images">
                            {images.map((img, index) => (
                                <div
                                    key={index}
                                    className="destination-details-wrap d-flex cursor-pointer"
                                    onClick={() => setMainImage(img)}
                                    style={{ cursor: "pointer" }}
                                >
                                    <img src={img} className="img-fluid" alt="" />
                                </div>
                            ))}
                        </div>

                        <div className="col-lg-6 position-relative destination-main-image h-100">
                            <img src={`/public/${tour.image}`} className="img-fluid w-100" alt='' />
                        </div>
                    </div>
                    <h2 className="fw-bold mt-5 fs-1">
                    {tour.name}
                    <div className="ms-3">
                        <FavoriteButton 
                            destinationId={tour.id} 
                            className="btn"
                            style={{ background: "none", border: "none", padding: "0" }}
                        />
                    </div>
                    </h2>
                    
                    {/* Book Now Button with Status */}
                    <div className="d-flex align-items-center gap-3">
                        <button type="button" className="btn fs-4 open-bbok-btn" data-bs-toggle="modal" data-bs-target="#bookingModal">
                            <i className="bi bi-calendar-plus me-2"></i>Book Now
                        </button>
                        
                        {user && (
                            <BookingStatusIcon 
                                tourId={tour.id} 
                                userEmail={user.email}
                                className="booking-status-indicator"
                            />
                        )}
                    </div>
                    <div className="row">
                        <div className="col-lg-9">
                            <div className="row row-cols-2 row-cols-md-4 g-4 mt-2">
                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-building me-3 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        Accommodation: <br />
                                        <strong>5 Star Hotel</strong>
                                    </div>
                                </div>

                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-cash me-2 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        Admission Fee: <br />
                                        <strong>No</strong>
                                    </div>
                                </div>

                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-geo-alt me-2 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        Arrival City:  <br /> <strong>{tour.location}</strong>
                                    </div>
                                </div>

                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-calendar3 me-2 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        Best Season:  <br /> <strong>Autumn</strong>
                                    </div>
                                </div>

                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-airplane me-2 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        Departure City:  <br /> <strong>Toronto</strong>
                                    </div>
                                </div>

                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-shield-check me-2 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        Insurance:  <br /> <strong>Cover 60%</strong>
                                    </div>
                                </div>

                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-x-circle me-2 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        Free Cancel:  <br /> <strong>Yes</strong>
                                    </div>
                                </div>

                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-translate me-2 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        Language:  <br /> <strong>English</strong>
                                    </div>
                                </div>

                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-person-check me-2 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        01 Guide:  <br /> <strong>Guided</strong>
                                    </div>
                                </div>

                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-person me-2 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        Minimum Age:  <br /> <strong>18</strong>
                                    </div>
                                </div>

                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-truck me-2 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        Hotel Transfer: <br />
                                        <strong>Available</strong>
                                    </div>
                                </div>

                                <div className="col d-flex align-items-center">
                                    <i className="bi bi-person-x me-2 destination-details-icon"></i>
                                    <div className="destination-details-info">
                                        Maximum Age:  <br /> <strong>54</strong>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="mt-5 row">
                        <div className="col-md-9">
                            <h2 className="fw-bold mt-5 fs-1">Overview</h2>
                            <p className="fs-5">
                                {tour.pere || "Fringilla a praesent aliquam proin ultrices imperdiet neque. Cras orci fusce pulvinar ridiculus integer fringilla placerat senectus fermentum interdum. Non libero hac commodo torquent finibus metus. Duis in nisi diam nunc habitasse lorem elit. Ante porta accumsan sociosqu faucibus ultrices posuere. Vivamus id efficitur tristique hac elit egestas. Sed efficitur fringilla habitant tempus tincidunt facilisis auctor pellentes sem. Aliquet taciti senectus maecenas duis rhoncus inceptos. Mus eleifend cras porta habitant ante ac lorem. Cubilia neque pretium at eu lectus id consequat metus ipsum pulvinar gravida. Tempor imperdiet magnis phasellus si sollicitudin quisque."}
                            </p>
                            <p className="fs-5">
                                Non libero hac commodo torquent finibus metus. Duis in nisi diam nunc habitasse lorem elit. Ante porta accumsan sociosqu faucibus ultrices posuere. Vivamus id efficitur tristique hac elit egestas. Sed efficitur fringilla habitant tempus tincidunt facilisis auctor pellentes sem.
                            </p>
                        </div>
                    </div>

                    <div className="mt-5 row">
                        <div className="col-md-9">
                            <h2 className="fw-bold mt-5 fs-1">Top Highlights</h2>
                            <p className="fs-5 mb-1">
                                Ante porta accumsan sociosqu faucibus ultrices posuere. Vivamus id efficitur tristique hac elit egestas. Sed efficitur fringilla habitant tempus tincidunt facilisis auctor pellentes sem. Aliquet taciti senectus maecenas duis rhoncus inceptos. Mus eleifend cras porta habitant ante ac lorem.
                            </p>
                            <ul className="list-unstyled mt-3">
                                <li className="fs-5 mb-1">
                                    <i className="bi bi-stars text-primary me-2"></i>
                                    Easily generate images with detailed text prompts
                                </li>
                                <li className="fs-5 mb-1">
                                    <i className="bi bi-stars text-primary me-2"></i>
                                    Customize your images with different styles, moods, colors
                                </li>
                                <li className="fs-5">
                                    <i className="bi bi-stars text-primary me-2"></i>
                                    Generate high-quality images with up to 8K resolution
                                </li>
                                <li className="fs-5 mb-1">
                                    <i className="bi bi-stars text-primary me-2"></i>
                                    Visit Tengboche the biggest and oldest monastery in the region
                                </li>
                                <li className="fs-5 mb-1">
                                    <i className="bi bi-stars text-primary me-2"></i>
                                    Travel through the Sherpa villages of Namche, Khumjung, Khunde, and Dingboche
                                </li>
                                <li className="fs-5 mb-1">
                                    <i className="bi bi-stars text-primary me-2"></i>
                                    Enjoy the amazing view of the Himalayas from Kala Patthar
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="row mt-5">
                        <div className="col-md-9">
                            <div className="row">
                                <h2 className="fw-bold mt-5 mb-4 fs-1">Included and Excluded</h2>
                                <div className="col-md-6 mb-3">
                                    <div className="bg-light p-3 rounded shadow-sm">
                                        <ul className="list-unstyled">
                                            <li className="fs-5 mb-2">
                                                <i className="bi bi-check2-circle text-primary me-2"></i>
                                                Meal as per hotel Plan and drinks free too.
                                            </li>
                                            <li className="fs-5 mb-2">
                                                <i className="bi bi-check2-circle text-primary me-2"></i>
                                                Return airport and round trip transfers.
                                            </li>
                                            <li className="fs-5 mb-2">
                                                <i className="bi bi-check2-circle text-primary me-2"></i>
                                                Accommodation on twin sharing basis.
                                            </li>
                                            <li className="fs-5 mb-2">
                                                <i className="bi bi-check2-circle text-primary me-2"></i>
                                                The above per day disposal basis
                                            </li>
                                            <li className="fs-5 mb-2">
                                                <i className="bi bi-check2-circle text-primary me-2"></i>
                                                Enjoy Brussels day tour Overnight Brussels
                                            </li>
                                        </ul>
                                    </div>
                                </div>

                                <div className="col-md-6 mb-3">
                                    <div className="bg-light p-3 rounded shadow-sm">
                                        <ul className="list-unstyled">
                                            <li className="fs-5 mb-2">
                                                <i className="bi bi-x-circle text-danger me-2"></i>
                                                Meal as per hotel Plan and drinks free too.
                                            </li>
                                            <li className="fs-5 mb-2">
                                                <i className="bi bi-x-circle text-danger me-2"></i>
                                                Return airport and round trip transfers.
                                            </li>
                                            <li className="fs-5 mb-2">
                                                <i className="bi bi-x-circle text-danger me-2"></i>
                                                Accommodation on twin sharing basis.
                                            </li>
                                            <li className="fs-5 mb-2">
                                                <i className="bi bi-x-circle text-danger me-2"></i>
                                                The above per day disposal basis
                                            </li>
                                            <li className="fs-5 mb-2">
                                                <i className="bi bi-x-circle text-danger me-2"></i>
                                                Enjoy Brussels day tour Overnight Brussels
                                            </li>
                                        </ul>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="row mt-5">
                        <div className="col-md-9">
                            <div className="form-container shadow">
                                <h5 className="mb-4 fs-3">You can send your enquiry via the form below.</h5>

                                <div className="mb-3">
                                    <strong className="fs-6">Trip name:</strong> <span className="text-danger">*</span>
                                    {tour.name}
                                </div>

                                <form className="destination-details-form">
                                    <div className="mb-3">
                                        <label className="form-label required">Your name</label>
                                        <input type="text" className="form-control" placeholder="Enter Your Name" />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label required">Your email</label>
                                        <input type="email" className="form-control" placeholder="Enter Your Email" />
                                    </div>

                                    <div className="row g-3 mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label required">Country</label>
                                            <select className="form-select">
                                                <option selected disabled>Choose a country</option>
                                                <option>USA</option>
                                                <option>UK</option>
                                                <option>India</option>
                                                <option>Canada</option>
                                            </select>
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label required">Contact number</label>
                                            <input type="tel" className="form-control" placeholder="Enter Your Contact Number" />
                                        </div>
                                    </div>

                                    <div className="row g-3 mb-3">
                                        <div className="col-md-6">
                                            <label className="form-label required">No. of Adults</label>
                                            <input type="number" className="form-control" placeholder="Enter Number of Adults" />
                                        </div>
                                        <div className="col-md-6">
                                            <label className="form-label">No. of Children</label>
                                            <input type="number" className="form-control" placeholder="Enter Number of Children" />
                                        </div>
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label required">Enquiry Subject</label>
                                        <input type="text" className="form-control" placeholder="Enquiry Subject" />
                                    </div>

                                    <div className="mb-3">
                                        <label className="form-label required">Your Message</label>
                                        <textarea className="form-control" rows="4" placeholder="Enter Your Message"></textarea>
                                    </div>

                                    <div className="text-center">
                                        <button type="submit" className="btn btn-purple px-5 py-2">Send Email</button>
                                    </div>
                                </form>
                            </div>
                        </div>
                    </div>

                    {/* New Reviews Section */}
                    <div className="row mt-5">
                        <div className="col-12">
                            <Reviews 
                                itemType="destination" 
                                itemId={parseInt(id)} 
                                itemName={tour?.name || "Tour"} 
                            />
                        </div>
                    </div>
                </div>
            </div>

          {/* Book Modal */}
<div className="modal fade" id="bookingModal" tabIndex="-1" aria-labelledby="bookingModalLabel" aria-hidden="true">
    <div className="modal-dialog modal-xl modal-dialog-centered">
        <div className="modal-content">
            <div className="modal-body book-modal-wrap d-flex p-0">
                <div className="col-lg-7 p-4">
                    <form onSubmit={handleBooking}>
                        <h6 className="mb-4">TRAVELLERS</h6>
                        <div className="mb-3">
                            <label>Your Name</label>
                            <input
                                type="text"
                                className="form-control"
                                value={userName}
                                onChange={e => setUserName(e.target.value)}
                                required
                            />
                        </div>
                        <div className="mb-3">
                            <label>Your Email</label>
                            <input
                                type="email"
                                className="form-control"
                                value={userEmail}
                                onChange={e => setUserEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="card mb-3 shadow-sm">
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <h6>Adult</h6>
                                    <small>/ Person</small>
                                </div>
                                <h5>${priceAdult.toLocaleString()}</h5>
                                <div className="text-end">
                                    <div className="input-group book-qount">
                                        <input
                                            type="number"
                                            className="form-control text-center"
                                            min={1}
                                            value={adultCount}
                                            onChange={(e) => setAdultCount(Number(e.target.value))}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="card mb-3 shadow-sm">
                            <div className="card-body d-flex justify-content-between align-items-center">
                                <div>
                                    <h6>Child</h6>
                                    <small>/ Person</small>
                                </div>
                                <h5>${priceChild.toLocaleString()}</h5>
                                <div className="text-end">
                                    <div className="input-group book-qount">
                                        <input
                                            type="number"
                                            className="form-control text-center"
                                            min={1}
                                            value={childCount}
                                            onChange={(e) => setChildCount(Number(e.target.value))}
                                        />
                                    </div>
                                </div>
                            </div>
                        </div>
                        <div className="text-center mt-4">
                            <button
                                type="submit"
                                className="btn btn-primary fs-4 rounded-pill px-5 py-2"
                                disabled={bookingLoading}
                            >
                                {bookingLoading ? 'Booking...' : 'Proceed To Checkout'}
                            </button>
                        </div>
                        {bookingSuccess && <div className="alert alert-success mt-3">{bookingSuccess}</div>}
                        {bookingError && <div className="alert alert-danger mt-3">{bookingError}</div>}
                    </form>
                </div>
                <div className="col-lg-5 bg-light p-4">
                    <div className="d-flex justify-content-between mb-4">
                        <h5 className="text-muted">BOOKING SUMMARY</h5>
                        <button type="button" className="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
                    </div>
                    <h6>{tour?.name} - {tour?.location}</h6>
                    <p>Starting Date: <strong>April 27, 2025</strong></p>
                    <div className="mb-2">
                        <div className="d-flex justify-content-between">
                            <span>Adult: {adultCount} x ${priceAdult}</span>
                            <span>${adultTotal.toLocaleString()}</span>
                        </div>
                        <div className="d-flex justify-content-between">
                            <span>Child: {childCount} x ${priceChild}</span>
                            <span>${childTotal.toLocaleString()}</span>
                        </div>
                    </div>
                    <hr />
                    <div className="d-flex justify-content-between fw-bold fs-5">
                        <span>Total :</span>
                        <span>${total.toLocaleString()}</span>
                    </div>
                </div>
            </div>
        </div>
    </div>
</div>

{/* Success Notification */}
{showSuccessNotification && (
    <BookingSuccessNotification
        booking={latestBooking}
        onViewInvoice={() => {
            setShowInvoice(true);
            setShowSuccessNotification(false);
        }}
        onClose={() => setShowSuccessNotification(false)}
    />
)}

{/* Invoice Modal */}
<Invoice 
    show={showInvoice}
    onHide={() => setShowInvoice(false)}
    booking={latestBooking}
    tour={tour}
/>
        </>
    );
}

export default ToursDetails;