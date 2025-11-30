let rightCount = 0 // oikeiden vastausten määrä nollataan aluksi ja annetaan kasvaa oikeinden vastuasten mukaan.

// ensimmäisen elokuvan oikean vastuaksen tarkistus ja yritysten laskenta.
document.addEventListener('DOMContentLoaded', function() {
  let wrongCount = 0 // väärien vastausten määrä nollataan jokaisen kysymyksen tarkistus -funktion alussa.
  document.querySelector('.nappi').addEventListener('click', function() {
      const correctAnswers = ['the shawshank redemption', 'shawshank redemption', 'Rita Hayworth - Avain pakoon', 'rita hayworth avain pakoon'] // Nämä ovat oikeat vastaukset
      
      const userInput = document.getElementById('answerInput').value.trim().toLowerCase()
      
      if (correctAnswers.includes(userInput)) { // Jos vastaus on oikein kasvaa oikeiden pisteiden määrä yhdellä ja elokuvan juliste paljastetaan, sekä alert oikeasta vastauksesta.
          rightCount++
          document.getElementById('rightCount',).innerText = rightCount
          alert('Tämä on oikea vastaus!')
          document.getElementById('answerInput').disabled = true
          document.querySelector('.nappi').disabled = true
          document.getElementById('img1').style.opacity = '1'
          document.getElementById('wrongCount').innerText = '0' // Väärien vastausten määrä nollataan sivulla, ettei tule sekaannuksia, kun siirrytään seuraavaan elokuvaan.
          document.getElementById('rightCount2').innerHTML = rightCount
          return
      }
      else { // Jos vastaus on vääri yritysten/väärien vastausten määrä kasvaa yhdellä ja tulee alert väärästä vastauksesta.
      wrongCount++
      document.getElementById('wrongCount').innerText = wrongCount
      alert('Väärä vastaus!')
      }
      
      if (wrongCount >= 3) { // Jos väärä vastaus on jo kolmas tulee alert ja paljastuu oikea vastaus. Lisäksi vastuaskenttä otetaan pois käytöstä.
          alert('Vastasit väärin kolmesti. Yritykset loppuivat.')
          document.getElementById('answerInput').disabled = true
          document.querySelector('.nappi').disabled = true
          document.getElementById('img1').style.opacity = '1'
          document.getElementById('wrongCount').innerText = '0' // Väärien vastausten määrä nollataan sivulla, ettei tule sekaannuksia, kun siirrytään seuraavaan elokuvaan.
      }
      document.getElementById('rightCount2').innerHTML = rightCount // Pidetään oikeiden vastuasten lasku mukana, jotta se näkyy oikein visan lopussa.
  })
})

// Samat toistetaan jokaiselle elokuvalle.
document.addEventListener('DOMContentLoaded', function() {
  let wrongCount = 0
  document.querySelector('.nappi3').addEventListener('click', function() {
      const correctAnswers = ['the dark knight', 'dark knight', 'yön ritari']
      
      const userInput = document.getElementById('answerInput2').value.trim().toLowerCase()
      
      if (correctAnswers.includes(userInput)) {
          rightCount++
          document.getElementById('rightCount').innerText = rightCount
          alert('Tämä on oikea vastaus!')
          document.getElementById('answerInput2').disabled = true
          document.querySelector('.nappi3').disabled = true
          document.getElementById('img2').style.opacity = '1'
          document.getElementById('wrongCount').innerText = '0'
          document.getElementById('rightCount2').innerHTML = rightCount
          return
      }
      
      else {
        wrongCount++
        document.getElementById('wrongCount').innerText = wrongCount
        alert('Väärä vastaus!')
        }

      if (wrongCount >= 3) {
          alert('Vastasit väärin kolmesti. Yritykset loppuivat.')
          document.getElementById('answerInput2').disabled = true
          document.querySelector('.nappi3').disabled = true
          document.getElementById('img2').style.opacity = '1'
          document.getElementById('wrongCount').innerText = '0'
      }
      document.getElementById('rightCount2').innerHTML = rightCount
  })
})

document.addEventListener('DOMContentLoaded', function() {
  let wrongCount = 0
  document.querySelector('.nappi5').addEventListener('click', function() {
      const correctAnswers = ['oppenheimer']
      
      const userInput = document.getElementById('answerInput3').value.trim().toLowerCase()
      
      if (correctAnswers.includes(userInput)) {
          rightCount++
          document.getElementById('rightCount').innerText = rightCount
          alert('Tämä on oikea vastaus!')
          document.getElementById('answerInput3').disabled = true
          document.querySelector('.nappi5').disabled = true
          document.getElementById('img3').style.opacity = '1'
          document.getElementById('wrongCount').innerText = '0'
          document.getElementById('rightCount2').innerHTML = rightCount
          return
      }

      else {
      wrongCount++
      document.getElementById('wrongCount').innerText = wrongCount
      alert('Väärä vastaus!')
      }

      if (wrongCount >= 3) {
          alert('Vastasit väärin kolmesti. Yritykset loppuivat.')
          document.getElementById('answerInput3').disabled = true
          document.querySelector('.nappi5').disabled = true
          document.getElementById('img3').style.opacity = '1'
          document.getElementById('wrongCount').innerText = '0'
      }
      document.getElementById('rightCount2').innerHTML = rightCount
  })
})

document.addEventListener('DOMContentLoaded', function() {
  let wrongCount = 0
  document.querySelector('.nappi7').addEventListener('click', function() {
      const correctAnswers = ['the matrix', 'matrix']
    
      const userInput = document.getElementById('answerInput4').value.trim().toLowerCase()
      
      if (correctAnswers.includes(userInput)) {
          rightCount++
          document.getElementById('rightCount').innerText = rightCount
          alert('Tämä on oikea vastaus!')
          document.getElementById('answerInput4').disabled = true
          document.querySelector('.nappi7').disabled = true
          document.getElementById('img4').style.opacity = '1'
          document.getElementById('wrongCount').innerText = '0'
          document.getElementById('rightCount2').innerHTML = rightCount
          return
      }
      
      else {
      wrongCount++
      document.getElementById('wrongCount').innerText = wrongCount
      alert('Väärä vastaus!')
      }

      if (wrongCount >= 3) {
          alert('Vastasit väärin kolmesti. Yritykset loppuivat.')
          document.getElementById('answerInput4').disabled = true
          document.querySelector('.nappi7').disabled = true
          document.getElementById('img4').style.opacity = '1'
          document.getElementById('wrongCount').innerText = '0'
      }
      document.getElementById('rightCount2').innerHTML = rightCount
  })
})

document.addEventListener('DOMContentLoaded', function() {
  let wrongCount = 0
  document.querySelector('.nappi9').addEventListener('click', function() {
      const correctAnswers = ['the silence of the lambs', 'silence of the lambs', 'uhrilampaat']
      
      const userInput = document.getElementById('answerInput5').value.trim().toLowerCase()
      
      if (correctAnswers.includes(userInput)) {
          rightCount++
          document.getElementById('rightCount').innerText = rightCount
          alert('Tämä on oikea vastaus!')
          document.getElementById('answerInput5').disabled = true
          document.querySelector('.nappi9').disabled = true
          document.getElementById('img5').style.opacity = '1'
          document.getElementById('wrongCount').innerText = '0'
          document.getElementById('rightCount2').innerHTML = rightCount
          return
      }
      
      else {
      wrongCount++
      document.getElementById('wrongCount').innerText = wrongCount
      alert('Väärä vastaus!')
      }

      if (wrongCount >= 3) {
          alert('Vastasit väärin kolmesti. Yritykset loppuivat.')
          document.getElementById('answerInput5').disabled = true
          document.querySelector('.nappi9').disabled = true
          document.getElementById('img5').style.opacity = '1'
          document.getElementById('wrongCount').innerText = '0'
      }
      document.getElementById('rightCount2').innerHTML = rightCount
  })
})

document.addEventListener('DOMContentLoaded', function() {
  let wrongCount = 0
  
  document.querySelector('.nappi11').addEventListener('click', function() {
    const correctAnswers = ['shutter island', 'suljettu saari'];
    
    const userInput = document.getElementById('answerInput6').value.trim().toLowerCase()
    
    if (correctAnswers.includes(userInput)) {
      rightCount++
      document.getElementById('rightCount').innerText = rightCount
      alert('Tämä on oikea vastaus!')
      document.getElementById('answerInput6').disabled = true
      document.querySelector('.nappi11').disabled = true
      document.getElementById('img6').style.opacity = '1'
      document.getElementById('wrongCount').innerText = '0'
    }
    
    else {
      wrongCount++;
      document.getElementById('wrongCount').innerText = wrongCount
      alert('Väärä vastaus!')
      
      if (wrongCount >= 3) {
        alert('Vastasit väärin kolmesti. Yritykset loppuivat.')
        document.getElementById('answerInput6').disabled = true
        document.querySelector('.nappi11').disabled = true
        document.getElementById('img6').style.opacity = '1'
        document.getElementById('wrongCount').innerText = '0'
      }
    }

    document.getElementById('rightCount2').innerHTML = rightCount


  
  })
})

// Kun painetaan "Seuraava" -nappia tapahtuu seuraavat asiat: Piilotetaan nykyisen elokuvan divit ja napit, paljastetaan seuraavan elokuvan divit ja napit, asetetaan seuraavan elokuvan divit ja napit oikeille kohdille sivulla.
  document.addEventListener("DOMContentLoaded", function() {
    var button = document.querySelector(".nappi2")
    var centeredDiv = document.querySelector(".centered-div")
    var stackedDiv = document.querySelector(".stacked-div")
    var give = document.querySelector(".nappi")
    var answer = document.querySelector(".vastaus")
    var clue = document.querySelector(".vihjeBtn")
    var stackedDiv3 = document.querySelector(".stacked-div3")
    button.addEventListener("click", function() {
        centeredDiv.style.opacity = 0
        give.style.opacity = 0
        answer.style.opacity = 0
        clue.style.opacity = 0
        button.style.opacity= 0
        stackedDiv.style.display= "block"
        stackedDiv.style.marginBottom= "450px"
        stackedDiv.style.height= "800px"
        stackedDiv3.style.display= "block"
        stackedDiv3.style.marginLeft= "-470px"
    })
})

// Samat jatkuvat muiden elokuvien kohdalla.
document.addEventListener("DOMContentLoaded", function() {
  var button = document.querySelector(".nappi4")
  var stackedDivdar = document.querySelector(".dar")
  var stackedDivopp = document.querySelector(".opp")
  var give = document.querySelector(".nappi3")
  var answer = document.querySelector(".vastaus2")
  var clue = document.querySelector(".vihjeBtn2")
  var stackedDiv4 = document.querySelector(".stacked-div4")

  button.addEventListener("click", function() {
      stackedDivdar.style.opacity = 0
      give.style.opacity = 0
      answer.style.opacity = 0
      clue.style.opacity = 0
      button.style.opacity= 0
      stackedDivopp.style.marginBottom= "1350px"
      stackedDivopp.style.height= "800px"
      stackedDiv4.style.display= "block"
      stackedDiv4.style.marginLeft= "-470px"
      stackedDivopp.style.display= "block"
  })
})

document.addEventListener("DOMContentLoaded", function() {
  var button = document.querySelector(".nappi6")
  var stackedDivopp = document.querySelector(".opp")
  var stackedDivmat = document.querySelector(".mat")
  var give = document.querySelector(".nappi")
  var answer = document.querySelector(".vastaus")
  var clue = document.querySelector(".vihjeBtn")
  var stackedDiv5 = document.querySelector(".stacked-div5")
  var stackedDiv4 = document.querySelector(".stacked-div4")

  button.addEventListener("click", function() {
    stackedDivopp.style.opacity = 0
    stackedDiv4.style.opacity = 0
    give.style.opacity = 0
    answer.style.opacity = 0
    clue.style.opacity = 0
    button.style.opacity= 0
    stackedDivmat.style.marginBottom= "3200px"
    stackedDivmat.style.height= "800px"
    stackedDiv5.style.display= "block"
    stackedDiv5.style.marginLeft= "-470px"
    stackedDivmat.style.display= "block"
  })
})

document.addEventListener("DOMContentLoaded", function() {
  var button = document.querySelector(".nappi8")
  var stackedDivmat = document.querySelector(".mat")
  var stackedDivsil = document.querySelector(".sil")
  var give = document.querySelector(".nappi")
  var answer = document.querySelector(".vastaus")
  var clue = document.querySelector(".vihjeBtn")
  var stackedDiv5 = document.querySelector(".stacked-div5")
  var stackedDiv6 = document.querySelector(".stacked-div6")

  button.addEventListener("click", function() {
    stackedDivmat.style.opacity = 0
    stackedDiv5.style.opacity = 0
    give.style.opacity = 0
    answer.style.opacity = 0
    clue.style.opacity = 0
    button.style.opacity= 0
    stackedDivsil.style.marginBottom= "6900px"
    stackedDivsil.style.height= "800px"
    stackedDiv6.style.display= "block"
    stackedDiv6.style.marginLeft= "-470px"
    stackedDivsil.style.display= "block"
  })
})

document.addEventListener("DOMContentLoaded", function() {
  var button = document.querySelector(".nappi10")
  var stackedDivsil = document.querySelector(".sil")
  var stackedDivshu = document.querySelector(".shu")
  var give = document.querySelector(".nappi")
  var answer = document.querySelector(".vastaus")
  var clue = document.querySelector(".vihjeBtn")
  var stackedDiv6 = document.querySelector(".stacked-div6")
  var stackedDiv7 = document.querySelector(".stacked-div7")

  button.addEventListener("click", function() {
    stackedDivsil.style.opacity = 0
    stackedDiv6.style.opacity = 0
    give.style.opacity = 0
    answer.style.opacity = 0
    clue.style.opacity = 0
    button.style.opacity= 0
    stackedDivshu.style.marginBottom= "14400px"
    stackedDivshu.style.height= "800px"
    stackedDiv7.style.display= "block"
    stackedDiv7.style.marginLeft= "-470px"
    stackedDivshu.style.display= "block"
  })
})

// Viimeisen elokuvan kohdalla lisätään "takaisin" -nappi, jolla pääsee visan alkuun. Lisäksi muita nappeja ei tuoda ruudulle, pelkkä tulos divi.
document.addEventListener("DOMContentLoaded", function() {
  var button = document.querySelector(".nappi12")
  var stackedDivshu = document.querySelector(".shu")
  var stackedDivtulos = document.querySelector(".tulos")
  var give = document.querySelector(".nappi")
  var answer = document.querySelector(".vastaus")
  var clue = document.querySelector(".vihjeBtn")
  var stackedDiv7 = document.querySelector(".stacked-div7")
  var takaisin = document.querySelector(".takaisin")

  button.addEventListener("click", function() {
    stackedDivshu.style.opacity = 0
    stackedDiv7.style.opacity = 0
    give.style.opacity = 0
    answer.style.opacity = 0
    clue.style.opacity = 0
    button.style.opacity= 0
    stackedDivtulos.style.marginBottom= "29200px"
    stackedDivtulos.style.height= "800px"
    stackedDivtulos.style.display= "block"
    takaisin.style.opacity= 1

    // kutsutaan rank funktiota
    rank();
  })

  // rank funktiolla saadaan visan loppuun pisteitä vastaava viesti ja kuva poppareista.
  function rank() {
    if (rightCount === 0) {
      document.getElementById('rank').innerHTML = "Mene katsomaan elokuvia!"
      document.getElementById('rankImage').src = "img/0piste.png"
    } else if (rightCount === 1) {
      document.getElementById('rank').innerHTML = "Sentään sait yhden oikein :)"
      document.getElementById('rankImage').src = "img/1piste.png"
    } else if (rightCount === 2) {
      document.getElementById('rank').innerHTML = "Hyvä yritys! Kehitä tietämystäsi uusien ja klassikoiden kanssa."
      document.getElementById('rankImage').src = "img/2piste.png"
    }
    else if (rightCount === 3) {
      document.getElementById('rank').innerHTML = "Puolet oikein! Olet selvästi elokuvien ystävä."
      document.getElementById('rankImage').src = "img/3piste.png"
    }
    else if (rightCount === 4) {
      document.getElementById('rank').innerHTML = "Tietosi elokuvista on hyvä tai olet sattunut katsomaan juuri näitä elokuvia."
      document.getElementById('rankImage').src = "img/4piste.png"
    }
    else if (rightCount === 5) {
      document.getElementById('rank').innerHTML = "Lähellä täysiä pisteitä. Olet suuri elokuvien fani!"
      document.getElementById('rankImage').src = "img/5piste.png"
    }
    else {
      document.getElementById('rank').innerHTML = "Mahtavaa! Sait kaikki kysymykset oikein. Olet oikea elokuvien ekspertti!"
      document.getElementById('rankImage').src = "img/6piste.png"
    }
  }
})