// Jokaisen elokuvan toinen ja kolmas vihje paljastuu nappia painamalla.
$(document).ready(function() {
    $(".vihjeBtn").click(function() {

      if($(".vihje2").css("opacity") == 0) {
        $(".vihje2").fadeTo("slow", 1)
      } else {

        if($(".vihje3").css("opacity") == 0) {
          $(".vihje3").fadeTo("slow", 1)
        }
      }
    })
  })

  $(document).ready(function() {
    $(".vihjeBtn2").click(function() {

      if($(".vihje4").css("opacity") == 0) {
        $(".vihje4").fadeTo("slow", 1)
      } else {

        if($(".vihje5").css("opacity") == 0) {
          $(".vihje5").fadeTo("slow", 1)
        }
      }
    })
  })

  $(document).ready(function() {
    $(".vihjeBtn3").click(function() {

      if($(".vihje6").css("opacity") == 0) {
        $(".vihje6").fadeTo("slow", 1)
      } else {

        if($(".vihje7").css("opacity") == 0) {
          $(".vihje7").fadeTo("slow", 1)
        }
      }
    })
  })

  $(document).ready(function() {
    $(".vihjeBtn4").click(function() {

      if($(".vihje8").css("opacity") == 0) {
        $(".vihje8").fadeTo("slow", 1)
      } else {

        if($(".vihje9").css("opacity") == 0) {
          $(".vihje9").fadeTo("slow", 1)
        }
      }
    })
  })

  $(document).ready(function() {
    $(".vihjeBtn5").click(function() {

      if($(".vihje10").css("opacity") == 0) {
        $(".vihje10").fadeTo("slow", 1)
      } else {

        if($(".vihje11").css("opacity") == 0) {
          $(".vihje11").fadeTo("slow", 1)
        }
      }
    })
  })

  $(document).ready(function() {
    $(".vihjeBtn6").click(function() {

      if($(".vihje12").css("opacity") == 0) {
        $(".vihje12").fadeTo("slow", 1)
      } else {

        if($(".vihje13").css("opacity") == 0) {
          $(".vihje13").fadeTo("slow", 1)
        }
      }
    })
  })

  // Pieni animaatio tulos diville, joka muuttaa taustan värin ja tekstin koon, kun hiiri menee sen päälle.
  $(document).ready(function(){
    $(".tulos").mouseenter(function(){
        var tausta = $(".tulos")
        var koko = $(".tulos")
        tausta.css("background-color", "aqua")
        koko.animate({fontSize: '1.5em'}, "slow")
    })

    
    $(".tulos").mouseleave(function(){
        var tausta = $(".tulos")
        var koko = $(".tulos")
        tausta.css("background-color", "lightblue")
        koko.animate({fontSize: '1em'}, "slow")
    })
})