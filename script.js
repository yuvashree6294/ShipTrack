function trackShipment() {

    let shipmentId = document.getElementById("shipment_id").value.trim();

    if (shipmentId === "") {
        alert("Please enter your Shipment ID.");
        return;
    }

    window.location.href = "/track/" + encodeURIComponent(shipmentId);

}