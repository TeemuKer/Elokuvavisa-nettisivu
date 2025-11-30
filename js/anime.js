// animaatio ensimmäiselle vihjeelle, kun sivu avataan
anime({
    targets: '.vihje1',
    opacity: 1,
    duration: 3000,
    easing: 'easeInOutQuad'
})

// animaatio elokuvavisa otsikolle
function runAnimation() {
    anime({
        targets: '.otsikko',
        translateX: 100,
        duration: 1000,
        complete: function() {
            anime({
                targets: '.otsikko',
                translateX: -100,
                duration: 2000,
                complete: function() {
                    anime({
                        targets: '.otsikko',
                        translateX: 0,
                        duration: 1000,
                        complete: runAnimation
                    })
                }
            })
        }
    })
}
runAnimation()

// animaatio pisteille vasemmassa yläkulmassa
function runAnimation2() {
    anime({
        targets: '.pisteet',
        translateY: -10,
        duration: 1000,
        complete: function() {
            anime({
                     targets: '.pisteet',
                      translateY: 0,
                      duration: 1000,
                       complete: runAnimation2
                    })
                }
            })
        }
runAnimation2()

// animaatio yritys laskurille oikeaan yläkulmaan
function runAnimation3() {
    anime({
        targets: '.yritys',
        skew: '-50',
        duration: 1000,
        delay: 3000,
        complete: function() {
            anime({
                targets: '.yritys',
                skew: '50',
                duration: 2000,
                complete: function() {
                    anime({
                        targets: '.yritys',
                        skew: '0',
                        duration: 1000,
                        complete: runAnimation3
                    })
                }
            })
        }
    })
}
runAnimation3();

// animaation takaisin paluu -napille visan lopussa, jotta se on helppo huomata.
function runAnimation4() {
    anime({
        targets: '.takaisin',
        scale: 1.5,
        complete: function() {
            anime({
                     targets: '.takaisin',
                      scale: 1,
                      duration: 1000,
                       complete: runAnimation4
                    })
                }
            })
        }
runAnimation4()

// animaatio lopussa esitetylle kuvalle
anime({
    targets: '.pop',
    rotate: {
      value: '+=360',
      duration: 2000,
      easing: 'easeInOutSine'
    },
    loop: true,
    autoplay: true,
    delay: 1000
  })

// kello, joka laskee ylös tuntiin asti
anime({
    targets: '.numerot',
    innerHTML: [0, 3600],
    easing: 'linear',
    round: 1,
    duration: 3600000
  })