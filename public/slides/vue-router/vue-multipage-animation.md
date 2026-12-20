### Application web classique

* Une page par lien
* Requête HTTP obligatoire

<div class="r-stack" style="margin-top: 10px">
<div class="fragment fade-out" data-fragment-index="1">  
<browser-frame></browser-frame>
</div>

<div class="fragment fade-in-then-out" data-fragment-index="1">  

<browser-frame url="https://www.example.com">
  <div slot="content" style="background-color: gray" class="deferred">
    <ul style="margin-top: 20px; text-decoration: underline">
      <li>Article bleu</li>
      <li>Article jaune</li>
    </ul>
  </div>
  <div slot="network">
      <div class="from-left">➡<br/>req</div>
      <div class="deferred from-right">⬅<br/>rés</div>
  </div>
</browser-frame>

</div>

<div class="fragment fade-in-then-out" data-fragment-index="2">

<browser-frame url="https://www.example.com/blue">
  <div slot="content" style="background-color: lightblue" class="deferred">
    <h6>Titre</h6>
    <ul style="margin-top: 20px; text-decoration: underline">
      <li>Page principale</li>
    </ul>
  </div>
  <div slot="network">
      <div class="from-left">➡<br/>req</div>
      <div class="deferred from-right">⬅<br/>rés</div>
  </div>
</browser-frame>

</div>

<div class="fragment fade-in-then-out">  

<browser-frame url="https://www.example.com">
  <div slot="content" style="background-color: gray" class="deferred">
    <ul style="margin-top: 20px; text-decoration: underline">
      <li>Article bleu</li>
      <li>Article jaune</li>
    </ul>
  </div>
  <div slot="network">
      <div class="from-left">➡<br/>req</div>
      <div class="deferred from-right">⬅<br/>rés</div>
  </div>
</browser-frame>

</div>

<div class="fragment">  

<browser-frame url="https://www.example.com/yellow">
  <div slot="content" style="background-color: lightyellow" class="deferred">
    <h6>Titre</h6>
    <ul style="margin-top: 20px; text-decoration: underline">
      <li>Page principale</li>
    </ul>
  </div>
  <div slot="network">
      <div class="from-left">➡<br/>req</div>
      <div class="deferred from-right">⬅<br/>rés</div>
  </div>
</browser-frame>

</div>

</div>
