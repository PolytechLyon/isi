### Application web monopage

* Une page par application
* Requête HTTP asynchrone _si nécessaire_

<div class="r-stack" style="margin-top: 10px">
<div class="step-animation" style="display: flex; flex-direction: row">
    <div style="height: 300px; width: 300px; background-color: white; color: black; font-size: .5em">
      <pre style="width: 100%; padding-top: 3px; margin: 0"> • • • <span class="swap" data-on="1,3">https://www.example.com</span><span class="swap" data-on="2">https://www.example.com/blue</span><span class="swap" data-on="4">https://www.example.com/yellow</span></pre>
      <div style="margin: 4px; width: calc(100% - 8px); height: calc(20% - 24px); background-color: lightgray" data-on="1,2,3,4" data-late="1">
        En-tête fixe
      </div>
      <div style="margin: 4px; display: flex; flex-direction: row; height: calc(80% - 4px);">
        <div style="width: calc(40% - 2px); height:100%; background-color: lightgray" data-on="1,2,3,4" data-late="1">
            Barre fixe
        </div>
        <div style="margin-left: 4px; width: calc(60% - 2px); height: 100%; display: grid">
          <div style="grid-area: 1 / 1; background-color: lightgray" data-on="1,3" data-late="1,2,4">
            <ul style="margin-top: 20px; text-decoration: underline">
              <li>Article bleu</li>
              <li>Article jaune</li>
            </ul>
          </div>
          <div style="grid-area: 1 / 1; background-color: lightblue" data-on="2" data-late="2">
            <h6>Titre</h6>
            <ul style="margin-top: 20px; text-decoration: underline">
              <li>Page principale</li>
            </ul>
          </div>
          <div style="grid-area: 1 / 1; background-color: lightyellow" data-on="4" data-late="4">
            <h6>Titre</h6>
            <ul style="margin-top: 20px; text-decoration: underline">
              <li>Page principale</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
    <div style="display: grid; width: 5em">
      <div style="grid-area: 1 / 1; display: flex; flex-direction: column; align-items: center; justify-content: center">
        <div class="from-left" data-on="1">➡<br/>1re req</div>
        <div class="from-right" data-on="1" data-late="1">⬅<br/>rés</div>
      </div>
      <div style="grid-area: 1 / 1; display: flex; flex-direction: column; align-items: center; justify-content: center">
        <div class="from-left" data-on="2,4">➡<br/>ajax</div>
        <div class="from-right" data-on="2,4" data-late="2,4">⬅<br/>rés</div>
      </div>
      <div style="grid-area: 1 / 1; display: flex; flex-direction: column; align-items: center; justify-content: center" data-on="3">
        <div>↩</div>
        <div>en mém.</div>
      </div>
    </div>
    <div style="display: flex; align-items: center; justify-content: center; font-size: 128px">🖥</div>
</div>
</div>
<span class="fragment step"></span>
<span class="fragment step"></span>
<span class="fragment step"></span>
<span class="fragment step"></span>
