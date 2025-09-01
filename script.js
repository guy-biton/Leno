document.addEventListener('DOMContentLoaded',function(){
  // Mobile Menu
    const toggleButton = document.querySelector('.navbar__mobile-menu-toggle');
    const mobileMenu = document.querySelector('.navbar__mobile-menu-items');
    toggleButton.addEventListener('click',function(){
        mobileMenu.classList.toggle('active');
    });
    // Video Modal
    const modal=document.getElementById('videoModal');
    const videoButton=document.querySelector('.preview__video-button');
    const closeButton = document.querySelector('.modal__close-button');
    const videoPlayer=document.getElementById('videoPlayer');

    // Show Modal
    videoButton.addEventListener('click',function(){
      modal.style.display = 'block';
    // Replace Source attribute with the video URL
     videoPlayer.src = 'https://www.youtube.com/embed/8sXRyHI3bLw' ;
    // Close Modal
    closeButton.addEventListener('click',function(){
      modal.style.display ='none';
      videoPlayer.src = '';
    });
    // Close Modal on outter click
    window.addEventListener('click',function(event){
      if(event.target == modal){
        modal.style.display = 'none';
        videoPlayer.src = '';
      };
    })
  });
});

// Navigation Background on scroll
window.addEventListener('scroll',function(){
    const navbar = this.document.querySelector('navbar');
    if(window.scrollY > 0){
     navbar.classList.add('navbar--scroll');
    } else
    navbar.classList.remove('navbar--scroll');
});
