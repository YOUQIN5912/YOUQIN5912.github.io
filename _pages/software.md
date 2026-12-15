---
layout: default
title: "Software"
excerpt: "Research software for diffraction, X-ray absorption spectroscopy, atomistic modelling, and data analysis."
permalink: /software/
author_profile: false
---

<div class="research-home wiki-shell software-page">
  <a class="wiki-skip" href="#main-content">Skip to software</a>
  <aside class="wiki-sidebar software-sidebar">
    <a class="wiki-brand" href="{{ '/software/' | relative_url }}">Software</a>
    <nav class="software-sidebar__nav" aria-label="Software categories">
      <ul class="wiki-chapters">
        <li><a href="#overview">Overview</a></li>
        <li><a href="#teaching">Teaching</a></li>
        {% for group in site.data.software %}
        <li>
          <a class="software-category software-category--{{ group.id }}" href="#{{ group.id }}">
            <i class="fas fa-{{ group.icon }}" aria-hidden="true"></i>
            {{ group.title | escape }}
          </a>
        </li>
        {% endfor %}
        <li><a href="#workshop-materials">Tutorials &amp; workshop materials</a></li>
        <li><a href="#other-useful-links">Other useful links</a></li>
      </ul>
    </nav>
  </aside>

  <main id="main-content" class="wiki-article" tabindex="-1">
    <header class="wiki-header">
      <p class="wiki-eyebrow">Research software and resources</p>
      <h1 id="overview">Overview</h1>
    </header>
    <div class="wiki-content">
      <p class="software-overview">Tools and resources for structural characterisation, atomistic modelling, and data analysis. I share practical SOPs, tutorials and workshop notes below, covering workflows from laboratory diffraction to synchrotron PDF and XAS.</p>
      <p><a href="https://www.youtube.com/@qinyou7272">YouTube · @qinyou7272</a></p>

<section class="software-workshops" aria-labelledby="teaching">
  <h2 id="teaching">Teaching</h2>
  <p>These workshop slides, practical exercises and recordings follow the path from raw diffraction and absorption data to structural models.</p>
  <h3>Diffraction and total scattering</h3>
  <p>Start with the <a href="#xrd-pdf-xas-workshop">materials characterisation workshop</a>. Follow the <a href="#fit2d-macro-video">Fit2D demonstration</a> to reduce diffraction data, then explore <a href="#topas-bm01-sop">Rietveld refinement in TOPAS</a>.</p>
  <p>For large-box modelling, work through the <a href="#gsasii-rmc-tutorial">GSAS-II tutorial</a> and watch <a href="#rmcprofile-video">Running RMCProfile fits</a>.</p>
  <h3>X-ray absorption spectroscopy</h3>
  <p>Follow my demonstrations of <a href="#athena-exafs-video">processing Co spectra in Athena</a> and <a href="#artemis-exafs-video">fitting EXAFS in Artemis</a>. The <a href="#xas">XAS collection</a> includes school lectures and hands-on exercises.</p>
  <h3>Computational materials science</h3>
  <p>The <a href="/vasp-wiki/">UiO VASP Wiki</a> preserves the group's computational notes. Treat its cluster instructions as historical. For modelling tools, see <a href="#modelling">atomistic modelling</a>.</p>
  {% for post in site.teaching reversed %}{% include archive-single.html %}{% endfor %}
</section>

<section class="software-workshops" aria-labelledby="workshop-materials">
<h2 id="workshop-materials">Tutorials &amp; workshop materials</h2>
<div class="software-tutorials">
<ul>
<li class="software-tutorial" id="fit2d-macro-video">
<div class="software-tutorial__summary">
<p>
<strong>Fit2D macros for diffraction data reduction</strong>
</p>
<p>A short demonstration of using a Fit2D macro for diffraction data reduction.</p>
<p class="software-tutorial__meta"> Shared <time datetime="2026-11-17">17 Nov 2026</time>
</p>
<ul class="software-entry__links" aria-label="Resources for Fit2D macros for diffraction data reduction">
<li>
<a href="https://www.youtube.com/watch?v=rCrD9djcPpM">Watch on YouTube</a>
</li>
</ul>
</div>
</li>
<li class="software-tutorial" id="xrd-pdf-xas-workshop">
<div class="software-tutorial__summary">
<p>
<strong>Mastering materials characterization — from lab XRD to synchrotron XAS/PDF</strong>
</p>
<p>Workshop slides introducing Rietveld refinement, TOPAS, pair distribution functions and X-ray absorption spectroscopy, with BM01/BM31 data-processing examples and a hands-on TOPAS Launch Mode exercise.</p>
<p class="software-tutorial__meta"> Shared <time datetime="2026-11-17">17 Nov 2026</time>
</p>
<ul class="software-entry__links" aria-label="Resources for Mastering materials characterization — from lab XRD to synchrotron XAS/PDF">
<li>
<a href="/files/sops/XRD_PDF_XAS_workshop_Bo_final.pdf" download="">Download slides (PDF)</a>
</li>
</ul>
</div>
</li>
</ul>
</div>
</section>

  {% for group in site.data.software %}
  <section class="software-group software-category--{{ group.id }}" aria-labelledby="{{ group.id }}">
    <h2 id="{{ group.id }}">{{ group.title | escape }}</h2>
    <ul class="software-list">
      {% for item in group.items %}
      <li class="software-entry" id="{{ item.name | slugify }}">
        <div class="software-entry__summary">
          <h3><i class="fas fa-{{ item.icon }} resource-icon" aria-hidden="true"></i> {{ item.name | escape }}</h3>
          <p>{{ item.description | escape }}</p>
        </div>
        {% if item.links and item.links.size > 0 %}
        <ul class="software-entry__links" aria-label="Links for {{ item.name | escape }}">
          {% for link in item.links %}
          <li><a href="{{ link.url | escape }}" aria-label="{{ link.label | escape }} for {{ item.name | escape }}">{{ link.label | escape }}</a></li>
          {% endfor %}
        </ul>
        {% endif %}
        {{ site.data.software_tutorials[item.name] }}
      </li>
      {% endfor %}
    </ul>
  </section>
  {% endfor %}

  <section class="software-group" aria-labelledby="other-useful-links">
    <h2 id="other-useful-links">Other useful links</h2>
    <p>Selected resources from the <a href="https://scatteringpage.utk.edu/useful-links/">Page Research Group at the University of Tennessee, Knoxville</a>, with a few additions.</p>

    <h3>Materials Science</h3>
    <ul>
      <li><a href="https://next-gen.materialsproject.org/materials/">Materials Project</a> · Computed crystal structures and materials properties</li>
      <li><a href="https://www.rruff.net/">RRUFF mineral database</a> · Mineral chemistry, Raman spectra and diffraction data</li>
      <li><a href="http://abulafia.mt.ic.ac.uk/shannon/ptable.php">Shannon ionic radii</a> · Interactive periodic table and <a href="https://journals.iucr.org/paper?cnor=a12967">original reference</a></li>
    </ul>

    <h3>Crystal Structure Resources</h3>
    <ul>
      <li><a href="https://icsd.fiz-karlsruhe.de/">Inorganic Crystal Structure Database (ICSD)</a></li>
      <li><a href="https://www.crystallography.net/cod/search.html">Crystallography Open Database (COD)</a> · Search structures and download CIFs</li>
      <li><a href="https://www.rruff.net/amcsd/">American Mineralogist Crystal Structure Database (AMCSD)</a></li>
    </ul>

    <h3>Crystallography / Symmetry</h3>
    <ul>
      <li><a href="https://cryst.ehu.es/">Bilbao Crystallographic Server</a> · Space-group tables and symmetry tools</li>
      <li><a href="https://symotter.org/">Symmetry Resources at Otterbein University</a> · Tutorials on point groups and symmetry</li>
      <li><a href="https://iso.byu.edu/">ISOTROPY Software Suite</a> · Group-theoretical tools for crystal structures and phase transitions</li>
      <li><a href="https://crystalsymmetry.wordpress.com/2014/08/15/the-space-group-list-project-as-a-poster/">The Space Group List Project</a> · Examples of space groups in real crystals</li>
    </ul>

    <h3>Scattering Properties</h3>
    <ul>
      <li><a href="https://11bm.xray.aps.anl.gov/absorb/">APS X-ray absorption calculator</a></li>
      <li><a href="https://www.nist.gov/pml/x-ray-transition-energies-database">NIST X-ray Transition Energies Database</a></li>
      <li><a href="https://www.ncnr.nist.gov/resources/n-lengths/">NIST neutron scattering lengths and cross sections</a></li>
      <li><a href="https://www.ncnr.nist.gov/resources/activation/">NIST neutron activation and scattering calculator</a></li>
    </ul>
  </section>
    </div>
  </main>
</div>
