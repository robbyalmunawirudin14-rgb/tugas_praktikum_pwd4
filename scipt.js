const tombolKeatas = document.getElementById("tombolKeatas");
window.onscroll = function() {
    if( document.documentElement.scrollTop > 500){
        tombolKeatas.style.display = "block";
    }else{
        tombolKeatas.style.display = "none";
    }
};

tombolKeatas.onclick = function(){
    window.scrollTo({top: 0, behavior: 'smooth'});
};   //ini JS