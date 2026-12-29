'use strict';

// The name of your game, no spaces or special characters.
const name = 'HellStory';

// The version of the cache, changing this will force everything to be cached
// again.
// 0.2.0: bumped for Hell Socials selfies, Messages easter eggs, Credits screen, subpath SW fix & portrait support
const version = '0.2.0';

const files = [

	'./',

	// General Files
	'manifest.json',

	// Engine Files
	'engine/core/monogatari.css',
	'engine/core/monogatari.js',

	// HTML Files
	'index.html',

	// Style Sheets
	'style/main.css',

	// JavaScript Files
	'js/options.js',
	'js/storage.js',
	'js/pronouns.js',
	'js/script.js',
	'js/main.js',

	// Active Images, Scenes & Characters
	'assets/images/hellstorylogo.png',
	'assets/images/hell_flames_back.svg',
	'assets/images/hell_flames_front.svg',
	'assets/images/socials/lily_selfie_1.png',
	'assets/images/socials/lucy_selfie_1.png',
	'assets/images/socials/sam_selfie_1.png',
	'assets/images/socials/belle_selfie_1.png',
	'assets/images/socials/molly_selfie_1.png',
	'assets/scenes/office.jpg',
	'assets/scenes/traffic.jpg',
	'assets/characters/lily.png',
	'assets/characters/lucy.png',
	'assets/characters/belle.png',
	'assets/characters/sam.png',
	'assets/characters/molly.png',

	// Voice Blips & Story Sound Effects
	'assets/sounds/blip_lily.wav',
	'assets/sounds/blip_lucy.wav',
	'assets/sounds/blip_belle.wav',
	'assets/sounds/blip_sam.wav',
	'assets/sounds/blip_molly.wav',
	'assets/sounds/blip_you.wav',
	'assets/sounds/blip_narrator.wav',
	'assets/sounds/blip_unknown.wav',
	'assets/sounds/sfx_buzz.wav',
	'assets/sounds/sfx_msg_delete.wav',
	'assets/sounds/sfx_semi_horn.wav',
	'assets/sounds/sfx_sinkhole.wav',
	'assets/sounds/sfx_bikers.wav',
	'assets/sounds/sfx_glitch.wav',
	'assets/sounds/sfx_banana_slip.wav',
	'assets/sounds/sfx_fall_thud.wav',
	'assets/sounds/sfx_table_crash.wav',
	'assets/sounds/sfx_confetti.wav',
	'assets/sounds/sfx_weights_clang.wav',
	'assets/sounds/sfx_splash_lava.wav',
	'assets/sounds/sfx_hellmazon_pop.wav',
	'assets/sounds/sfx_boom_crash.wav',

	// App Images
	'favicon.ico',
	'assets/icons/icon_48x48.png',
	'assets/icons/icon_60x60.png',
	'assets/icons/icon_70x70.png',
	'assets/icons/icon_76x76.png',
	'assets/icons/icon_96x96.png',
	'assets/icons/icon_120x120.png',
	'assets/icons/icon_128x128.png',
	'assets/icons/icon_150x150.png',
	'assets/icons/icon_152x152.png',
	'assets/icons/icon_167x167.png',
	'assets/icons/icon_180x180.png',
	'assets/icons/icon_192x192.png',
	'assets/icons/icon_310x150.png',
	'assets/icons/icon_310x310.png',
	'assets/icons/icon_512x512.png'
];

self.addEventListener ('install', (event) => {
	self.skipWaiting ();
	event.waitUntil (
		caches.open (`${name}-v${version}`).then ((cache) => {
			return cache.addAll (files);
		})
	);
});

self.addEventListener ('activate', (event) => {
	event.waitUntil (
		caches.keys ().then ((keyList) => {
			return Promise.all (keyList.map ((key) => {
				if (key !== `${name}-v${version}`) {
					return caches.delete (key);
				}
			}));
		})
	);
	return self.clients.claim ();
});

self.addEventListener ('fetch', (event) => {

	if (event.request.method !== 'GET') {
		return;
	}

	event.respondWith (
		caches.match (event.request).then ((cached) => {
			function fetchedFromNetwork (response) {
				const cacheCopy = response.clone ();

				caches.open (`${name}-v${version}`).then (function add (cache) {
					cache.put (event.request, cacheCopy);
				});
				return response;
			}

			function unableToResolve () {
				return new Response (`
					<!DOCTYPE html><html lang=en><title>Bad Request</title><meta charset=UTF-8><meta content="width=device-width,initial-scale=1"name=viewport><style>body,html{width:100%;height:100%}body{text-align:center;color:#545454;margin:0;display:flex;justify-content:center;align-items:center;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,Oxygen,Ubuntu,Cantarell,"Open Sans","Fira Sans","Droid Sans","Helvetica Neue",sans-serif}h1,h2{font-weight:lighter}h1{font-size:4em}h2{font-size:2em}</style><div><h1>Service Unavailable</h1><h2>Sorry, the server is currently unavailable or under maintenance, try again later.</h2></div>
				`, {
					status: 503,
					statusText: 'Service Unavailable',
					headers: new Headers ({
						'Content-Type': 'text/html'
					})
				});
			}

			const isSameOrigin = new URL(event.request.url).origin === self.location.origin;
			const networkRequest = isSameOrigin ? new Request(event.request, { cache: 'no-cache' }) : event.request;
			const networked = fetch (networkRequest)
				.then (fetchedFromNetwork, unableToResolve)
				.catch (unableToResolve);

			return networked.then ((response) => {
				if (response && response.ok) {
					return response;
				}
				return cached || response;
			});
		})
	);
});