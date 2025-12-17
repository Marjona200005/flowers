angular.module('myApp', ['ngAnimate'])
  .controller('MainCtrl', function($scope) {
    $scope.active = null;

    $scope.setActive = function(section) {
      $scope.active = section;
    };

    $scope.reset = function() {
      $scope.active = null;
    };

    $scope.cards = [
      { title: 'ROSE', desc: 'Known for their beauty and fragrance', image: 'https://i.pinimg.com/736x/20/11/a8/2011a8294acb68fac49e34cce45c9c5c.jpg' },
      { title: 'TULIP', desc: 'Bright, cup-shaped spring flowers', image: 'https://i.pinimg.com/736x/bd/6a/ec/bd6aec14520f3b5763ac221063db719e.jpg' },
      { title: 'SUN FLOWER', desc: 'Tall, large yellow petals', image: 'https://i.pinimg.com/736x/0d/7e/4c/0d7e4c96e9ab54d3d403a9112a5990e5.jpg' }
    ];

    $scope.newCard = {};
    $scope.addCard = function() {
      if ($scope.newCard.title && $scope.newCard.desc && $scope.newCard.image) {
        $scope.cards.push(angular.copy($scope.newCard));
        $scope.newCard = {};
      }
    };

    $scope.order = {};
    $scope.orders = [];
    $scope.addOrder = function() {
      if ($scope.order.name && $scope.order.surname && $scope.order.flower && $scope.order.quantity && $scope.order.phone) {
        $scope.orders.push(angular.copy($scope.order));
        $scope.order = {};
      }
    };
  });
