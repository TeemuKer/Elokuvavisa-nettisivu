// taustan vaihdokset seuraava, anna vastaus, vihje -napeille, ohjeille ja vastauskentälle.
angular.module('app', [])
.controller('MyCtrl', function($scope) {
  $scope.hover = {
    vihjeBtn: false,
    nappi: false,
    nappi2: false,
    teksti: false,
    teksti2: false,
    teksti3: false,
    vastaus: false
  }
})