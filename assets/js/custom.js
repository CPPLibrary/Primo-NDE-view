// (function() {
//   "use strict";
//   'use strict';


//   angular.module('csuTopAlertBar', []);

//   var app = angular.module('viewCustom', ['angularLoad', 'multipleAnalytics', 'csuTopAlertBar']);

//   /****************************************************************************************************/

//   /*In case of CENTRAL_PACKAGE - comment out the below line to replace the other module definition*/

//   /*var app = angular.module('centralCustom', ['angularLoad']);*/

//   /****************************************************************************************************/

//   // 20230629 Added Central Package GA tracking module to replace GA UA function

//   app.constant('analyticsOptions', {
//     enabled: true,
//     siteSource: 'ga4',
//     siteId: 'G-RFNKEW4XVR'
//   });

//   app.controller('prmLogoAfterController', [function() {
//     this.$onInit = function() {
//       var vm = this;
//       vm.getIconLink = getIconLink;

//       function getIconLink() {
//         return vm.parentCtrl.iconLink;
//       }
//     }
//   }]);


//   //update template to include new URL for institution
//   app.component('prmLogoAfter', {
//     bindings: {
//       parentCtrl: '<'
//     },
//     controller: 'prmLogoAfterController',
//     template: '<div class="product-logo product-logo-local" layout="row" layout-align="start center" layout-fill id="banner"><a href="https://www.cpp.edu/library/index.shtml"><img class="logo-image" alt="{{::(\'nui.header.LogoAlt\' | translate)}}" ng-src="{{$ctrl.getIconLink()}}"/></a></div>'
//   });
//   // 20230629 Remove code below after testing new GA 
//   // Code from Fullerton to assist with Google Analytics
//   app.run(function($rootScope, $location, $state, $stateParams) {
//     $rootScope.$on('$locationChangeSuccess', function(event, toState, fromState) {
//       if (fromState != toState && ga) {
//         console.log('$locationChangeSuccess | event: ', event);
//         console.log('$locationChangeSuccess | referrerUrl: ', fromState);
//         console.log('$locationChangeSuccess | newUrl: ', toState);
//         console.log('$locationChangeSuccess | document.title: ', document.title);
//         // _paq.push(['setReferrerUrl', fromState]);
//         // _paq.push(['setCustomUrl', toState]);
//         // // not all pages update the title, just main and journal searches.
//         // _paq.push(['setDocumentTitle', document.title]);

//         /*
//             // google analytics example, but simpler but possibly not as definitive  */
//         ga('set', 'page', $location.url());
//         ga('send', 'pageview');

//         // alert( toState);

//       }
//     });
//   });

//   // Manually disable direct linking
//   //app.component('prmSearchResultAvailabilityLineAfter', {
//   //	bindings: { parentCtrl: '<' },
//   //	controller: 'prmSearchResultAvailabilityLineAfterController',
//   //	template: 	''
//   //});
//   //
//   //app.controller('prmSearchResultAvailabilityLineAfterController', ['$rootScope', function($rootScope){
//   //	this.parentCtrl.result.delivery.availabilityLinks[0] = 'detailsGetit1'
//   //}]);

//   // Change how many navigation bar tabs are displayed for different screen sizes
//   app.controller('prmMainMenuAfterController', ['$scope', function($scope) {
//     this.$onInit = function() {
//       console.log(this.parentCtrl.showCount())
//       this.$mdMedia = this.parentCtrl.$mdMedia;
//       //(min-width: 1600px) and (max-width: 1919px): "(min-width: 1600px) and (max-width: 1919px)"
//       //gt-sm: "(min-width: 960px)"
//       //xl: "(min-width: 1920px)"
//       //lg: "(min-width: 1280px) and (max-width: 1919px)"
//       //md: "(min-width: 960px) and (max-width: 1279px)"
//       //sm: "(min-width: 600px) and (max-width: 959px)"
//       //xs: "(max-width: 599px)"
//       this.parentCtrl.showCount = function() {
//         if (this.$mdMedia('xl')) {
//           return 13;
//         }
//         if (this.$mdMedia('(min-width: 1600px) and (max-width: 1919px)')) { //lgPlus
//           return 10;
//         }
//         if (this.$mdMedia('lg')) {
//           return 7;
//         }
//         if (this.$mdMedia('md')) {
//           return 4;
//         }
//         if (this.$mdMedia('sm')) {
//           return 2;
//         }
//         if (this.$mdMedia('xs')) {
//           return 0;
//         }
//         return 7;
//       }
//       console.log(this.parentCtrl.showCount())
//       console.log(this.parentCtrl.configurationUtil.getMainMenuConfiguration())
//       console.log($scope)
//     }
//   }]);

//   app.component('prmMainMenuAfter', {
//     bindings: {
//       parentCtrl: '<'
//     },
//     controller: 'prmMainMenuAfterController',
//     template: ''
//   });

//   // Add 'Back to library search' functionality for newspaper search
//   app.controller('prmNewspapersFacetAfterController', ['$scope', function($scope) {
//     this.$onInit = function() {
//       this.newspapersService = this.parentCtrl.newspapersService
//       // this.parentCtrl.resetSearchParams = function () {}
//       this.parentCtrl.goToNewspapers = function() {
//         this.newspapersService.savedSearchParams = {
//           ...this.newspapersService.$stateParams
//         }
//         this.newspapersService.addCameFromGoToNewspapersfromRegularSearch("facetRT"),
//           this.newspapersService.goToNewspapersFromSearch()
//       }
//       console.log(this.parentCtrl);
//       console.log($scope);
//     }
//   }]);


//   app.component('prmNewspapersFacetAfter', {
//     bindings: {
//       parentCtrl: '<'
//     },
//     controller: 'prmNewspapersFacetAfterController',
//     template: ''
//   });

//   app.component('prmNewspapersSpotlightAfter', {
//     bindings: {
//       parentCtrl: '<'
//     },
//     controller: 'prmNewspapersFacetAfterController',
//     template: ''
//   });

//   app.controller('prmBackToLibrarySearchAfterController', ['$scope', function($scope) {
//     this.$onInit = function() {
//       this.newspapersService = this.parentCtrl.newspapersService
//       this.resetSearchParams = this.parentCtrl.resetSearchParams
//       this.parentCtrl.backToSearch = function() {
//         this.resetSearchParams(),
//           this.newspapersService.cameFromSearch = !1,
//           this.newspapersService.cameFromFeaturedSearch = !1,
//           this.newspapersService.featuredTitle = "",
//           this.newspapersService.featuredDescription = "",
//           this.$state.go('exploreMain.search', this.newspapersService.savedSearchParams, {
//             inherit: !1,
//             reload: !0
//           })
//       }
//       this.parentCtrl.resetSearchParams = function() {}
//       console.log(this.parentCtrl)
//       console.log($scope)
//     }
//   }]);


//   app.component('prmBackToLibrarySearchAfter', {
//     bindings: {
//       parentCtrl: '<'
//     },
//     controller: 'prmBackToLibrarySearchAfterController',
//     template: ''
//   });

//   app.controller('prmNewspapersSearchBarAfterController', ['$scope', function($scope) {
//     this.$onInit = function() {
//       this.mainSearchField = this.parentCtrl.mainSearchField
//       this.scope = this.parentCtrl.scope
//       this.featuredScope = this.parentCtrl.featuredScope
//       this.newspapersService = this.parentCtrl.newspapersService
//       this.searchEvent = this.parentCtrl.searchEvent
//       this.parentCtrl.onSubmit = function() {
//         if (this.mainSearchField) {
//           var e = {
//             mainSearchField: "any,contains," + this.mainSearchField,
//             scopeField: this.scope,
//             featuredScopeField: void 0,
//             mode: void 0,
//             issn: void 0,
//             facet: void 0,
//             mfacet: void 0,
//             pfilter: void 0
//           };
//           this.newspapersService.cameFromSearch = !1
//           this.newspapersService.cameFromFeaturedSearch = !1,
//             this.newspapersService.featuredTitle = "",
//             this.newspapersService.featuredDescription = "",
//             "featured" === this.scope && (e.featuredScopeField = this.featuredScope,
//               e.issn = this.newspapersService.nameIssnMap[this.featuredScope],
//               this.newspapersService.cameFromFeaturedSearch = !0,
//               this.newspapersService.featuredTitle = this.featuredScope,
//               this.newspapersService.featuredDescription = this.newspapersService.nameDescMap[this.featuredScope]),
//             this.searchEvent.emit(e)
//         }
//       }
//       console.log(this.parentCtrl)
//       console.log($scope)
//     }
//   }]);


//   app.component('prmNewspapersSearchBarAfter', {
//     bindings: {
//       parentCtrl: '<'
//     },
//     controller: 'prmNewspapersSearchBarAfterController',
//     template: ''
//   });


//   // Custom Fines/Fees link; First the original link has to be hidden and then the custom one gets created
//   //hide the original link
//   app.component('prmFinesAfter', {
//     bindings: {
//       parentCtrl: '<'
//     },
//     controller: 'prmFinesAfterController',
//     template: ''
//   });

//   //hide the original link
//   app.controller('prmFinesAfterController', ['$rootScope', function($rootScope) {
//     this.$onInit = function() {
//       this.parentCtrl.finesService._payFinesLink = '';
//     }
//   }]);

//   //replace the original link in the fines overview section
//   app.run(['$templateCache', function($templateCache) {
//     $templateCache.put('components/account/overview/finesOverview/fines-overview.html', $templateCache.get('components/account/overview/finesOverview/fines-overview.html').replace('<md-button class="button-link" ng-href="{{$ctrl.payFinesLink}}" target="_blank" aria-label="Pay fines button"><span translate="fines.payfinelink"></span><prm-icon icon-type="{{$ctrl.accountIcons.externalLinkIcon.type}}" svg-icon-set="{{$ctrl.accountIcons.externalLinkIcon.iconSet}}" icon-definition="{{$ctrl.accountIcons.externalLinkIcon.icon}}"></prm-icon></md-button>', '<prm-fines-overview-inner parent-ctrl="$ctrl"></prm-fines-overview-inner>'));
//   }]);

//   //fines overview section link
//   // commenting out per CB
//  /* app.component('prmFinesOverviewAfter', {
//     bindings: {
//       parentCtrl: '<'
//     },
//     controller: 'finesLinkController',
//     template: '<md-button ng-if="$ctrl.hasFines && $ctrl.hasEmail && $ctrl.hasLink" class="button-as-link button-external-link inline-button" ng-href="{{::$ctrl.payFinesLink}}" target="_blank"><span translate="fines.payfinelink" style="top: 0;"></span><prm-icon icon-type="{{::$ctrl.parentCtrl.accountIcons.externalLinkIcon.type}}" svg-icon-set="{{::$ctrl.parentCtrl.accountIcons.externalLinkIcon.iconSet}}" icon-definition="{{::$ctrl.parentCtrl.accountIcons.externalLinkIcon.icon}}" style="top: -2px; position: relative;"></prm-icon></md-button>'
//   }); */

//   //fines tab section link
//   app.component('prmAccountLinksAfter', {
//     bindings: {
//       parentCtrl: '<'
//     },
//     controller: 'finesLinkController',
//     template: '<md-button ng-if="$ctrl.hasFines && $ctrl.hasEmail && $ctrl.hasLink" class="button-as-link button-external-link inline-button" ng-href="{{::$ctrl.payFinesLink}}" target="_blank"><span translate="fines.payfinelink" style="top: 0;"></span><prm-icon icon-type="{{::$ctrl.parentCtrl.accountIcons.externalLinkIcon.type}}" svg-icon-set="{{::$ctrl.parentCtrl.accountIcons.externalLinkIcon.iconSet}}" icon-definition="{{::$ctrl.parentCtrl.accountIcons.externalLinkIcon.icon}}" style="top: -2px; position: relative;"></prm-icon></md-button>'
//   });


//   //fines link controller
//   app.controller('finesLinkController', ['$rootScope', '$scope', '$http', function($rootScope, $scope, $http) {
//     this.$onInit = function() {
//       this.hasLink = false;
//       this.hasFines = false;
//       this.hasEmail = false;
//       this.hideLinkBelowAmount = 5;
//       if (this.parentCtrl.hasOwnProperty('finesOverviewService') || this.parentCtrl.tabName == 'fines') {
//         this.finesService = $scope.$parent.$parent.$ctrl.finesService;
//         this.getPayFinesLink = function(vid) {
//           let payFinesLink = '';
//           let payFinesConfig = this.finesService.mappingTablesCache.findByProperties('My Account Links', {
//             source1: vid,
//             source2: 'fines.payfinelink'
//           });
//           if (payFinesConfig.length === 0) {
//             payFinesConfig = this.finesService.mappingTablesCache.findByProperties('My Account Links', {
//               source1: 'default',
//               source2: 'fines.payfinelink'
//             });
//           }
//           if (payFinesConfig.length > 0) {
//             payFinesLink = payFinesConfig[0].target;
//           }
//           if (payFinesLink != '') this.hasLink = true;
//           return payFinesLink;
//         }
//         this.setFineTotal = function(response) {
//           if (response.data) {
//             let findFineTotal = response.data.listofactions.action.find(action => action.type === 'Fines')
//             if (findFineTotal) this.fineTotal = findFineTotal.value
//             this.payFinesLink = this.payFinesLink.replace('{{amount}}', this.fineTotal);
//             if (this.fineTotal >= this.hideLinkBelowAmount) this.hasFines = true;
//           }
//         }

//         this.setEmail = function(response) {
//           if (response.data && response.data.data) {
//             this.payFinesLink = this.payFinesLink.replace('{{email}}', response.data.data.email);
//             this.hasEmail = true;
//           }
//         }

//         this.fineTotal = 0
//         this.userName = $rootScope.$$childTail.$ctrl.jwtUtilService.getDecodedToken().userName
//         this.payFinesLink = this.getPayFinesLink(this.finesService.vid).replace('{{userid}}', this.userName);
//         this.finesService.accountService.makeIlsRequest('counters', null).then(response => this.setFineTotal(response))
//         $http({
//           method: 'GET',
//           url: this.finesService.accountService.ilsServices.personal_settings.path,
//           params: {
//             'vid': this.finesService.vid
//           }
//         }).then(response => this.setEmail(response));
//       }
//     }
//   }]);

//   angular.module('csuTopAlertBar').component('csuTopAlertBar', {
//     bindings: {
//       parentCtrl: '<'
//     },
//     templateUrl: 'custom/01CALS_PUP_ZTEST/html/module.csuTopAlertBar.html',
//     controller: ['$scope', 'csuTopAlertBar', 'csuTopAlertBarDefault', function($scope, csuTopAlertBar, csuTopAlertBarDefault) {
//       $scope.messageText = $scope.messageText || (csuTopAlertBar.hasOwnProperty("messageText") ? csuTopAlertBar.messageText : csuTopAlertBarDefault.messageText)
//       $scope.seeMoreURL = $scope.seeMoreURL || (csuTopAlertBar.hasOwnProperty("seeMoreURL") ? csuTopAlertBar.seeMoreURL : csuTopAlertBarDefault.seeMoreURL)
//       $scope.seeMoreText = $scope.seeMoreText || (csuTopAlertBar.hasOwnProperty("seeMoreText") ? csuTopAlertBar.seeMoreText : csuTopAlertBarDefault.seeMoreText)
//       $scope.newWindowText = $scope.newWindowText || (csuTopAlertBar.hasOwnProperty("newWindowText") ? csuTopAlertBar.newWindowText : csuTopAlertBarDefault.newWindowText)
//       $scope.advancedTemplate = csuTopAlertBar.hasOwnProperty("advancedTemplate") ? csuTopAlertBar.advancedTemplate : csuTopAlertBarDefault.advancedTemplate
//     }]
//   }).run(['$templateCache', 'csuTopAlertBar', 'csuTopAlertBarDefault', function($templateCache, csuTopAlertBar, csuTopAlertBarDefault) {
//     if (csuTopAlertBar.hasOwnProperty("enabled") ? csuTopAlertBar.enabled : csuTopAlertBarDefault.enabled) {
//       $templateCache.put('components/search/topbar/topbar.html', '<csu-top-alert-bar parent-ctrl="$ctrl"></csu-top-alert-bar>' + $templateCache.get('components/search/topbar/topbar.html'))
//     }
//   }]).value('csuTopAlertBar', {}).value('csuTopAlertBarDefault', {
//     enabled: false,
//     messageText: 'Your alert message here.',
//     seeMoreURL: 'https://www.calstate.edu/examplelink',
//     seeMoreText: 'See more',
//     newWindowText: '(opens in a new window)',
//     advancedTemplate: false
//   });

//   app.constant('csuTopAlertBar', {
//     enabled: false,
//     messageText: 'All your base are belong to us.',
//     seeMoreURL: 'https://www.calstate.edu/',
//     advancedTemplate: `
// 			<strong>
// 				<a href="https://www.cpp.edu/safety/safer-return/index.shtml">Safer Return to Campus</a> | <a href="https://www.cpp.edu/safety/coronavirus/">COVID-19 Health Alert</a>
// 			</strong>
// 			<p>Fall is predominantly virtual/remote. University critical services continue.</p>
// 		`
//   });

//   // 856 links to display
//   app.value('linksToKeep', [
//     "Display Source Record",
//     "University Library Technology Loan Agreement",
//     "View the finding aid in the Online Archive of California."
//   ]);

//   // hide rapido if there is full-text
//   app.value('hideRapido', {
//     enabled: true
//   });

// })(); //end of function

// // 20230629 Remove code below after testing new GA 
// // Google Analytics

// (function(i, s, o, g, r, a, m) {
//   i['GoogleAnalyticsObject'] = r;
//   i[r] = i[r] || function() {
//     (i[r].q = i[r].q || []).push(arguments)
//   }, i[r].l = 1 * new Date();
//   a = s.createElement(o),
//     m = s.getElementsByTagName(o)[0];
//   a.async = 1;
//   a.src = g;
//   m.parentNode.insertBefore(a, m)
// })(window, document, 'script', 'https://www.google-analytics.com/analytics.js', 'ga');

// ga('create', 'UA-18522228-7', 'auto');
// ga('send', 'pageview');
