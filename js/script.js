$('.team-slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover:false,
    pauseOnFocus:false,
    arrows:false, 
    dots: true,
    centerMode:true,  
    centerPadding: "0px",
  });
$('.customer-slider').slick({
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 2000,
    pauseOnHover:false,
    pauseOnFocus:false,
    arrows:false, 
    dots: true,
    centerMode:true,  
    centerPadding: "0px",
    responsive: [
      {
          breakpoint: 999,
          settings: "slick"
      },
      {
          breakpoint: 576,
           settings: {
                  slidesToShow: 1,
                  slidesToScroll: 1,
                  infinite: true,
                  autoplay:true,
                  dots: true,
                  vertical:true,
              }
      }
  ]
  });