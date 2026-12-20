### Application web monopage

* Une page par application
* Requête HTTP asynchrone _si nécessaire_

<div class="r-stack" style="margin-top: 10px">
<div class="fragment fade-out" data-fragment-index="1">  
<browser-frame></browser-frame>
</div>

<div class="fragment fade-in-then-out" data-fragment-index="1"> 

<browser-frame url="https://www.example.com">
  <mini-website slot="content" class="deferred">
    <div style="background-color: lightgray">
      <ul style="margin-top: 20px; text-decoration: underline">
        <li>Article bleu</li>
        <li>Article jaune</li>
      </ul>
    </div>
  </mini-website>
  <div slot="network">
      <div class="from-left">➡<br/>1re req</div>
      <div class="deferred from-right">⬅<br/>rés</div>
  </div>
</browser-frame>

</div>

<div class="fragment fade-in-then-out" data-fragment-index="2">

<browser-frame url="https://www.example.com/blue">
  <mini-website slot="content">
    <div class="deferred" style="background-color: lightblue">
      <h6>Titre</h6>
      <ul style="margin-top: 20px; text-decoration: underline">
        <li>Page principale</li>
      </ul>
    </div>
  </mini-website>
  <div slot="network">
      <div class="from-left">?￫<br/>ajax</div>
      <div class="deferred from-right">?￩</div>
  </div>
</browser-frame>

</div>

<div class="fragment fade-in-then-out">  

<browser-frame url="https://www.example.com">
  <mini-website slot="content">
    <div class="deferred" style="background-color: lightgray">
      <ul style="margin-top: 20px; text-decoration: underline">
        <li>Article bleu</li>
        <li>Article jaune</li>
      </ul>
    </div>
  </mini-website>
  <div slot="network">
        <div>↩</div>
        <div>en mém.</div>
  </div>
</browser-frame>

</div>

<div class="fragment">  

<browser-frame url="https://www.example.com/yellow">
  <mini-website slot="content">
    <div class="deferred" style="background-color: lightyellow">
      <h6>Titre</h6>
      <ul style="margin-top: 20px; text-decoration: underline">
        <li>Page principale</li>
      </ul>
    </div>
  </mini-website>
  <div slot="network">
        <div class="from-left">?￫<br/>ajax</div>
        <div class="deferred from-right">?￩</div>
  </div>
</browser-frame>

</div>

</div>
