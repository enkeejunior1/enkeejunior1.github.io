---
layout: page
permalink: /publications/
title: publications
nav: true
nav_order: 2
---

{% include bib_search.liquid %}

<div class="publications">
  <h2 class="bibliography">Published</h2>
  {% bibliography --group_by none --query @*[published=true]* %}
  <h2 class="bibliography">Preprints</h2>
  {% bibliography --group_by none --query @*[published!=true]* %}
</div>
