(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))o(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&o(r)}).observe(document,{childList:!0,subtree:!0});function t(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function o(n){if(n.ep)return;n.ep=!0;const a=t(n);fetch(n.href,a)}})();const p=new URLSearchParams(window.location.search),f=p.get("name")||"toi";let c=0,i=!1;function h(){const s=document.getElementById("app");s.innerHTML=`
    <div class="valentine-card">
      <div class="envelope">
        <div class="heart-icon">💕</div>
        <h1 class="title">Hey ${f}...</h1>
        <p class="question">Veux-tu être ma Valentine ?</p>
        <div class="hearts-decoration">
          <span>💗</span><span>💖</span><span>💗</span>
        </div>
        <div class="buttons">
          <button id="yes-btn" class="btn btn-yes">
            <span class="btn-text">Oui ! 💝</span>
            <span class="btn-hearts">❤️❤️❤️</span>
          </button>
          <button id="no-btn" class="btn btn-no">Non 😢</button>
        </div>
        <p class="hint" id="hint"></p>
      </div>
    </div>
    <div id="response-screen" class="response-screen hidden">
      <div class="response-content">
        <div class="big-heart">💖</div>
        <h1 class="response-title">Yaaay ! 🎉</h1>
        <p class="response-text">Je suis tellement heureux(se) !</p>
        <p class="response-text">On va passer une super Saint-Valentin ensemble ! 💕</p>
        <div class="hearts-explosion">
          ${Array(20).fill('<span class="explosion-heart">❤️</span>').join("")}
        </div>
      </div>
    </div>
  `,y(),g()}function y(){const s=document.getElementById("yes-btn"),e=document.getElementById("no-btn"),t=document.getElementById("hint");s.addEventListener("click",()=>{i||(i=!0,v())}),e.addEventListener("mouseenter",()=>{i||(d(e),c++,u(t))}),e.addEventListener("click",()=>{i||(d(e),c++,u(t))}),e.addEventListener("touchstart",o=>{i||(o.preventDefault(),d(e),c++,u(t))},{passive:!1})}function d(s){const t=document.querySelector(".valentine-card").getBoundingClientRect(),o=t.width-s.offsetWidth-40,n=t.height-s.offsetHeight-40,a=Math.random()*o-o/2,r=Math.random()*n-n/2;s.style.transform=`translate(${a}px, ${r}px) rotate(${Math.random()*20-10}deg)`;const l=document.getElementById("yes-btn"),m=1+c*.1;l.style.transform=`scale(${Math.min(m,1.8)})`}function u(s){const e=["Hmm, ce bouton semble avoir des problèmes... 🤔","Tu es sûr(e) de vouloir appuyer là ? 😏","Le bouton Oui est plus joli, non ? 💕","Ce bouton est timide apparemment... 🙈","Allez, dis oui ! 🥺","Je crois que c'est un signe ! ✨","Le bouton Non ne veut pas de toi 😂","Regarde comme le Oui est beau ! 💝"];s.textContent=e[Math.min(c-1,e.length-1)],s.classList.add("show")}function v(){const s=document.querySelector(".valentine-card"),e=document.getElementById("response-screen");s.classList.add("fade-out"),setTimeout(()=>{e.classList.remove("hidden"),e.classList.add("show"),b(),M()},500)}function g(){const s=document.getElementById("hearts-container"),e=["❤️","💕","💗","💖","💝","💘","💓","💞"];setInterval(()=>{if(document.querySelectorAll(".floating-heart").length>30)return;const t=document.createElement("div");t.className="floating-heart",t.textContent=e[Math.floor(Math.random()*e.length)],t.style.left=Math.random()*100+"vw",t.style.animationDuration=Math.random()*3+4+"s",t.style.fontSize=Math.random()*20+15+"px",t.style.opacity=(Math.random()*.5+.3).toString(),s.appendChild(t),setTimeout(()=>t.remove(),7e3)},300)}function b(){const s=document.getElementById("confetti-container"),e=["#ff6b6b","#ff8787","#ffa8a8","#ffc9c9","#ffe3e3","#ff69b4","#ff1493"];for(let t=0;t<150;t++)setTimeout(()=>{const o=document.createElement("div");o.className="confetti",o.style.left=Math.random()*100+"vw",o.style.backgroundColor=e[Math.floor(Math.random()*e.length)],o.style.animationDuration=Math.random()*2+2+"s",o.style.animationDelay=Math.random()*.5+"s",Math.random()>.5&&(o.style.borderRadius="50%"),s.appendChild(o),setTimeout(()=>o.remove(),5e3)},t*20)}function M(){const s=document.querySelectorAll(".explosion-heart");s.forEach((e,t)=>{const o=e,n=t/s.length*360,a=100+Math.random()*100,r=Math.cos(n*Math.PI/180)*a,l=Math.sin(n*Math.PI/180)*a;o.style.setProperty("--x",r+"px"),o.style.setProperty("--y",l+"px"),o.style.animationDelay=t*.05+"s"})}h();
