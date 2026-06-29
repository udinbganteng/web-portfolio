function hilang() {
    document.getElementById('menu').classList.add('hilang')
}

function munculmenu() {
    document.getElementById('menu').classList.remove('hilang')

}
function waaku() {
    const nomor = "6289638435479";
    const pesan = encodeURIComponent("Halo, Saya ingin bertaya.")
    const url = `https://api.whatsapp.com/send?phone=${nomor}&text=${pesan}`;

    window.open(url, '_blank')
}