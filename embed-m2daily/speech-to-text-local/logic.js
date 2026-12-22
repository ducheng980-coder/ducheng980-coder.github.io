(function(root,factory){if(typeof module==='object'&&module.exports)module.exports=factory();else root.SpeechLogic=factory();})(typeof self!=='undefined'?self:this,function(){'use strict';

function isSupported(env){env=env||(typeof window!=='undefined'?window:{});return !!(env.SpeechRecognition||env.webkitSpeechRecognition);}
function appendTranscript(existing,segment){existing=String(existing||'').trim();segment=String(segment||'').trim();if(!segment)return existing;if(!existing)return segment;var needSpace=/[A-Za-z0-9]$/.test(existing)&&/^[A-Za-z0-9]/.test(segment);return existing+(needSpace?' ':'')+segment;}
return{isSupported:isSupported,appendTranscript:appendTranscript,run:appendTranscript};

});
