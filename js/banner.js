function carrocel1(){
    document.getElementById('meu-banner').src='img/banner1.jpg';
    setTimeout('carrocel2()', 3000);
}

function carrocel2(){
    document.getElementById('meu-banner').src='img/banner2.jpg';
    setTimeout('carrocel3()', 3000);
}

function carrocel3(){
    document.getElementById('meu-banner').src='img/banner3.jpg';
    setTimeout('carrocel1()', 3000);
}