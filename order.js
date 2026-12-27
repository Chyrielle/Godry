const outletEl = document.getElementById('outlet');
const distanceEl = document.getElementById('distance');
const resultEl = document.getElementById('result');

function syncDistanceLimit() {
    const maxKm = outletEl.value === 'outlet1' ? 5 : 10;
    distanceEl.max = String(maxKm);
    distanceEl.placeholder = `1 - ${maxKm} km`;
}

outletEl.addEventListener('change', syncDistanceLimit);
syncDistanceLimit();

document.getElementById('orderForm').addEventListener('submit', function (event) {
    event.preventDefault();

    const outlet = outletEl.value;
    const service = document.getElementById('service').value;
    const weight = Number(document.getElementById('weight').value);
    const distance = Number(distanceEl.value);
    const maxDistance = outlet === 'outlet1' ? 5 : 10;

    if (!Number.isFinite(weight) || weight < 1) {
        resultEl.className = 'status-msg error';
        resultEl.textContent = 'Minimal berat pakaian adalah 1 kg.';
        return;
    }

    if (!Number.isFinite(distance) || distance < 1) {
        resultEl.className = 'status-msg error';
        resultEl.textContent = 'Minimal jarak antar-jemput adalah 1 km.';
        return;
    }

    if (distance > maxDistance) {
        resultEl.className = 'status-msg error';
        resultEl.textContent = `Jarak melebihi batas ${outlet === 'outlet1' ? 'Outlet 1 (maks. 5 km)' : 'Outlet 2 (maks. 10 km)'}.`;
        return;
    }


    const estimatedSubtotal = Math.round(weight * 10000);
    const platformCommission = Math.round(estimatedSubtotal * 0.1);
    const totalOngkir = 8000;

    const payload = {
        id: `ord-${Date.now()}`,
        outletLabel: outlet === 'outlet1' ? 'Outlet 1' : 'Outlet 2',
        serviceLabel: service === 'kg' ? 'Kiloan' : 'Satuan',
        weight,
        distance,
        estimatedSubtotal,
        platformCommission,
        totalOngkir
    };

    localStorage.setItem('godry_order', JSON.stringify(payload));
    localStorage.setItem('godry_tx_toast', '1');
    resultEl.className = 'status-msg ok';
    resultEl.textContent = 'Pesanan tersimpan, mengalihkan ke transaksi...';

    if (typeof showToast === 'function') {
        showToast('Pesanan berhasil terkirim.');
        setTimeout(() => {
            window.location.href = 'transaction.html';
        }, 750);
    } else {
        window.location.href = 'transaction.html';
    }
});