// Pesan saat tombol Beli Sekarang diklik
const tombolBeli = document.querySelectorAll(".card button");

tombolBeli.forEach(function(button){
    button.addEventListener("click", function(){
        alert("Terima kasih telah memilih produk ini. Fitur checkout akan segera tersedia.");
    });
});

// Tombol Belanja Sekarang pada banner
const tombolBanner = document.querySelector(".banner button");

if(tombolBanner){
    tombolBanner.addEventListener("click", function(){
        document.getElementById("elektronik").scrollIntoView({
            behavior:"smooth"
        });
    });
}

// Efek muncul saat halaman dibuka
window.addEventListener("load", function(){
    document.body.style.opacity = "1";
});