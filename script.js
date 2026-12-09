
document.getElementById("sendBookingWhatsApp").addEventListener("click", function() {

    let form = document.getElementById("bookingForm");

    if (!form.reportValidity()) {
        return;
    }

    let name = document.getElementById("customerName").value.trim();
    let phone = document.getElementById("customerPhone").value.trim();
    let make = document.getElementById("vehicleMake").value.trim();
    let model = document.getElementById("vehicleModel").value.trim();
    let service = document.getElementById("serviceRequired").value;
    let date = document.getElementById("bookingDate").value;
    let extra = document.getElementById("bookingMessage").value.trim();

    let bookingMessage =
        "NEW ACD BOOKING REQUEST\n\n" +
        "Customer: " + name + "\n" +
        "Phone: " + phone + "\n" +
        "Vehicle: " + make + " " + model + "\n" +
        "Service: " + service + "\n" +
        "Preferred Date: " + date + "\n" +
        "Additional Information: " + extra;

    let whatsappURL =
        "https://wa.me/263787213850?text=" +
        encodeURIComponent(bookingMessage);

    document.getElementById("bookingResult").textContent =
        "Opening WhatsApp...";
    
    window.location.href = whatsappURL;

});
