window.onload = function () {
    alert("Hello TEJ!");
};

function increase(qtyId) {
    let qty = document.getElementById(qtyId);
    qty.innerText = parseInt(qty.innerText || 0) + 1;
   // updateTotals();
}

// Decrease quantity
function decrease(qtyId) {
    let qty = document.getElementById(qtyId);
    let current = parseInt(qty.innerText || 0);
    if (current > 0) {
        qty.innerText = current - 1;
        //updateTotals();
    }
}


function updateTotals() {
    // Samosa total
    let priceSamosa = parseFloat(document.getElementById("pricesamosa").value) || 0;
    let qtySamosa = parseInt(document.getElementById("qtysamosa").innerText || 0);
    let totalSamosa = priceSamosa * qtySamosa;
    document.getElementById("totalsamosa").innerText = totalSamosa;

    // Tea total
    let priceTea = parseFloat(document.getElementById("pricetea").value) || 0;
    let qtyTea = parseInt(document.getElementById("qtytea").innerText || 0);
    let totalTea = priceTea * qtyTea;
    document.getElementById("totaltea").innerText = totalTea;
}

function finaltotal(){
    let priceSamosa = parseFloat(document.getElementById("pricesamosa").value) || 0;
    let qtySamosa = parseInt(document.getElementById("qtysamosa").innerText) || 0;
    let totalSamosa = priceSamosa * qtySamosa;
    document.getElementById("totalsamosa").innerText = totalSamosa;

    // Tea
    let priceTea = parseFloat(document.getElementById("pricetea").value) || 0;
    let qtyTea = parseInt(document.getElementById("qtytea").innerText) || 0;
    let totalTea = priceTea * qtyTea;
    document.getElementById("totaltea").innerText = totalTea;
    
    // Grand total
    let grandTotal = totalSamosa + totalTea;
    document.getElementById("totalprice").innerText = grandTotal;

    let vat = grandTotal * 0.13
    document.getElementById('totalvat').innerText = vat;

    let tip = grandTotal * 0.1
    document.getElementById('totaltip').innerText = tip;

    let alltotal = grandTotal + vat + tip
    document.getElementById('allprice').innerText = alltotal;
}

function submitBill() {
    let grandTotal = parseFloat(document.getElementById("totalprice").innerText) || 0;
    let vat = parseFloat(document.getElementById("totalvat").innerText) || 0;
    let tip = parseFloat(document.getElementById("totaltip").innerText) || 0;
    let finalTotal = parseFloat(document.getElementById("allprice").innerText) || 0;

    // ❗ check if calculation done
    if (finalTotal === 0) {
        alert("Please calculate total first!");
        return;
    }

    // 🔥 send to backend
    fetch("http://127.0.0.1:5000/api/bills", {
        method: "POST",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify({
            grandTotal: grandTotal,
            vat: vat,
            tip: tip,
            finalTotal: finalTotal
        })
    })
    .then(res => res.json())
    .then(data => {
        console.log(data);
        alert("✅ Bill saved successfully!");
    })
    .catch(err => {
        console.error(err);
        alert("❌ Error connecting to server");
    });
}