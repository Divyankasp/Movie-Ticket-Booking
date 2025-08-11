import React, { useEffect, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import jsPDF from "jspdf";
import "jspdf-autotable";
import "./Booking.css";

function Booking() {
  const [name, setName] = useState("");
  const [tickets, setTickets] = useState(1);
  const [showTime, setShowTime] = useState("10:00 AM");
  const [bookedSeats, setBookedSeats] = useState([]);
  const [selectedSeats, setSelectedSeats] = useState([]);
  const [paymentMethod, setPaymentMethod] = useState("Card");

  const navigate = useNavigate();
  const location = useLocation();
  const queryParams = new URLSearchParams(location.search);
  const movie = queryParams.get("movie");
  const image = queryParams.get("image");

  const rows = ["A", "B", "C", "D", "E"];
  const cols = Array.from({ length: 10 }, (_, i) => i + 1);
  const ticketPrice = 150;
  const totalAmount = tickets * ticketPrice;

  useEffect(() => {
    fetch("http://localhost:5000/bookings")
      .then((res) => res.json())
      .then((data) => {
        const seats = data.map((item) => `${item.row_label}${item.column_number}`);
        setBookedSeats(seats);
      })
      .catch((err) => console.error("Error fetching bookings:", err));
  }, []);

  const toggleSeat = (seat) => {
    if (bookedSeats.includes(seat)) return;
    if (selectedSeats.includes(seat)) {
      setSelectedSeats(selectedSeats.filter((s) => s !== seat));
    } else if (selectedSeats.length < tickets) {
      setSelectedSeats([...selectedSeats, seat]);
    } else {
      alert(`You can select up to ${tickets} seat(s).`);
    }
  };

  const generatePDF = (details) => {
    const doc = new jsPDF();
    doc.setFontSize(18);
    doc.text("Movie Ticket Confirmation", 20, 20);
    doc.setFontSize(12);
    doc.autoTable({
      startY: 30,
      head: [["Field", "Details"]],
      body: [
        ["Name", details.name],
        ["Movie", details.movie],
        ["Show Time", details.show_time],
        ["Seats", details.seats.join(", ")],
        ["Tickets", details.tickets],
        ["Payment Method", details.payment],
        ["Total Amount", `₹${details.total}`],
      ],
    });
    doc.save("Ticket_Receipt.pdf");
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name || selectedSeats.length !== Number(tickets)) {
      alert("Please enter name and select correct number of seats.");
      return;
    }

    try {
      for (let seat of selectedSeats) {
        const row_label = seat[0];
        const column_number = parseInt(seat.slice(1));
        const bookingData = {
          name,
          tickets: 1,
          show_time: showTime,
          movie,
          row_label,
          column_number
        };
        const response = await fetch("http://localhost:5000/book", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(bookingData)
        });
        if (!response.ok) throw new Error("Booking failed");
      }

      const details = {
        name,
        movie,
        show_time: showTime,
        tickets,
        payment: paymentMethod,
        total: totalAmount,
        seats: selectedSeats
      };

      generatePDF(details);
      alert("✅ Booking successful!");
      navigate("/success");
    } catch (err) {
      console.error("❌ Booking error:", err);
      alert("Error occurred while booking. Please try again.");
    }
  };

  return (
    <div className="booking-container">
      <div className="left-panel">
        <img src={image} alt={movie} className="movie-poster" />
      </div>
      <div className="right-panel">
        <h2>Book Tickets for {movie}</h2>
        <form onSubmit={handleSubmit}>
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <input
            type="number"
            min="1"
            value={tickets}
            onChange={(e) => {
              setTickets(Number(e.target.value));
              setSelectedSeats([]);
            }}
            required
          />

          <select value={showTime} onChange={(e) => setShowTime(e.target.value)}>
            <option value="10:00 AM">10:00 AM</option>
            <option value="1:00 PM">1:00 PM</option>
            <option value="4:00 PM">4:00 PM</option>
            <option value="7:00 PM">7:00 PM</option>
          </select>

          <select value={paymentMethod} onChange={(e) => setPaymentMethod(e.target.value)}>
            <option value="Card">Card</option>
            <option value="UPI">UPI</option>
            <option value="Cash">Cash</option>
          </select>

          <p><strong>Total Amount:</strong> ₹{totalAmount}</p>

          <div className="seat-layout">
            {rows.map((row) =>
              cols.map((col) => {
                const seat = `${row}${col}`;
                let status = "";
                if (bookedSeats.includes(seat)) status = "booked";
                else if (selectedSeats.includes(seat)) status = "selected";
                else status = "available";
                return (
                  <div
                    key={seat}
                    className={`seat ${status}`}
                    onClick={() => toggleSeat(seat)}
                  >
                    {seat}
                  </div>
                );
              })
            )}
          </div>

          <button type="submit">🎟️ Confirm & Pay</button>
        </form>
      </div>
    </div>
  );
}

export default Booking;