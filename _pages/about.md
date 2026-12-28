---
permalink: /
layout: profile
title: "Zhibo Zhang"
redirect_from:
  - /about/
  - /about.html
---

<div class="profile">
  <section class="wrap hero" aria-labelledby="name">
    <div class="bio">
      <div class="place">
        <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 0 1 16 0Z"/><circle cx="12" cy="10" r="3"/></svg>
        {{ site.author.location }}
      </div>
      <h1 id="name">{{ site.author.name }}</h1>
      <p class="lead">I’m a network modelling engineer at <a href="#industry-experience">Essential Energy</a> and a PhD candidate in Computer Science at <a href="https://www.unsw.edu.au/canberra">UNSW Canberra</a>.</p>
      <p>I work on electricity distribution models and the quality of the data behind them. My PhD research uses explainable AI to distinguish cyberattacks from electrical disturbances in microgrids.</p>
      <div class="contacts">
        <a class="email" href="mailto:{{ site.author.email }}"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><rect x="2" y="4" width="20" height="16" rx="2"/><path d="m3 6 9 7 9-7"/></svg>Email me</a>
        <a href="https://www.linkedin.com/in/{{ site.author.linkedin }}/">LinkedIn</a>
        <a href="{{ site.author.googlescholar | escape }}">Google Scholar</a>
        <a href="https://github.com/{{ site.author.github }}">GitHub</a>
      </div>
    </div>
    <div class="portrait">
      <svg class="circuit" viewBox="0 0 360 356" fill="none" stroke="currentColor" stroke-width="1.4" aria-hidden="true">
        <defs><pattern id="net" width="18" height="18" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#aac4bf" stroke="none"/></pattern></defs>
        <path fill="url(#net)" stroke="none" d="M0 0h360v356H0z"/>
        <path d="M2 277h35v-90h74M37 219H18v-68h19V37h85V9h107v27m104 54h15v94h-30m15 82h-19v67H184v14H83v-27m144 13v-15"/>
        <path d="M56 27v20m4-20v20m278 78h20m-20 5h20" stroke-width="2"/>
        <g stroke-width="2" fill="#f7faf8"><circle cx="37" cy="219" r="4"/><circle cx="122" cy="9" r="4"/><circle cx="314" cy="333" r="4"/><circle cx="184" cy="333" r="4"/></g>
        <g fill="#b75d33" stroke="none"><circle cx="2" cy="277" r="4"/><circle cx="333" cy="90" r="5"/><circle cx="83" cy="347" r="4"/></g>
      </svg>
      <img src="/{{ site.author.avatar }}" alt="Portrait of Zhibo Zhang" width="245" height="286" fetchpriority="high">
    </div>
  </section>

  <section id="industry-experience" aria-labelledby="industry-title">
    <div class="wrap block industry" id="essential-energy">
      <h2 id="industry-title">Industry Experience</h2>
      <div class="role">
        <h3>Essential Energy</h3>
        <p>Engineer, Network Modelling</p>
        <span class="date">May 2026 – Present · Full-time</span>
        <span>Queanbeyan, NSW, Australia</span>
        <a href="https://www.essentialenergy.com.au/about-us/our-network-area">About the network</a>
      </div>
      <div class="work">
        <h3>Distribution network modelling</h3>
        <p>I build, maintain and validate models of the electricity distribution network. I convert PSS SINCAL models into Common Information Model (CIM) data that conforms to the <a href="https://webstore.iec.ch/en/publication/34213" title="Common Distribution Power System Model, IEC 61968-13">CDPSM profile</a>.</p>
        <h3>Data quality assurance</h3>
        <p>I use Python and SQL in Databricks to automate quality checks on the converted data and flag inconsistencies for review.</p>
      </div>
    </div>
  </section>

  <section class="wrap block" id="publications">
    <span class="anchor" id="research"></span><span class="anchor" id="-projects"></span>
    <span class="anchor" id="-publications"></span><span class="anchor" id="-submitted-papers"></span>
    <div class="section-heading"><h2>Publications</h2><a href="{{ site.author.googlescholar | escape }}">Google Scholar</a></div>
    <div class="paper-tools">
      <label for="filter">By acceptance date</label>
      <input type="search" id="filter" placeholder="Search by title, venue or year" aria-label="Search by title, venue or year" hidden>
    </div>
    <ol id="papers">
      {% for paper in site.data.publications %}
      <li>
        <span class="date">{{ paper.date | escape }}</span>
        <div>
          <a href="{{ paper.url | escape }}">{{ paper.title | escape }}</a>
          <p>{{ paper.venue | escape }}{% if paper.dataset %} · <a href="{{ paper.dataset | escape }}">Dataset on IEEE DataPort</a>{% endif %}</p>
        </div>
      </li>
      {% endfor %}
    </ol>
    <div class="paper-actions">
      <button type="button" id="expand" aria-controls="papers" aria-expanded="false" hidden>Show all publications</button>
      <span id="matches" role="status"></span>
    </div>
  </section>

  <div class="wrap block split">
    <section id="experience">
      <span class="anchor" id="-experiences"></span>
      <h2>Academic roles</h2>
      <div class="timeline">
        <div><span class="date">2026 – Present · Part-time</span><h3>Technical Officer</h3><p>UNSW Canberra</p></div>
        <div><span class="date">Jul – Dec 2025</span><h3>Tutor, Control Systems</h3><p>Australian National University · ENGN3223/6223</p></div>
        <div><span class="date">Sep 2023 – Feb 2024</span><h3>Research Assistant</h3><p>City University of Hong Kong</p></div>
        <div><span class="date">2022 – 2023</span><h3>Teaching Assistant</h3><p>Khalifa University · Computing Using MATLAB and Foundations of Computer Science</p></div>
      </div>
    </section>
    <section id="education">
      <span class="anchor" id="-educations"></span>
      <h2>Education</h2>
      <div class="timeline">
        <div><span class="date">Feb 2024 – Present</span><h3>PhD candidate in Computer Science</h3><p><a href="https://www.unsw.edu.au/canberra/about-us/our-schools/school-of-systems-and-computing">UNSW Canberra, School of Systems and Computing</a></p>
          <details><summary>Supervisors</summary><p><a href="https://research.unsw.edu.au/people/professor-jiankun-hu">Jiankun Hu</a>, <a href="https://research.unsw.edu.au/people/associate-professor-hemanshu-pota">Hemanshu Pota</a>, <a href="https://www.unsw.edu.au/staff/shabnam-kasra-kermanshahi">Shabnam Kasra Kermanshahi</a> and <a href="https://www.unsw.edu.au/staff/benjamin-turnbull">Benjamin Turnbull</a></p></details>
        </div>
        <div><span class="date">Aug 2021 – Jul 2023</span><h3>MSc in Electrical and Computer Engineering</h3><p><a href="https://www.ku.ac.ae/">Khalifa University</a> · Abu Dhabi, UAE</p>
          <details><summary>Research group and advisers</summary><p>Ernesto Damiani, Chan Yeob Yeun and Fatma Taher advised my master’s research at the <a href="https://www.ku.ac.ae/c2ps">Center for Cyber-Physical Systems</a>. I have also worked with the centre as an external researcher.</p></details>
        </div>
        <div><span class="date">Sep 2020 – Jul 2021</span><h3>Exchange in Mechanical Engineering</h3><p><a href="https://en.nusri.cn/">National University of Singapore Suzhou Institute</a></p>
          <details><summary>Final-year project</summary><p>I completed my final-year project under the supervision of <a href="https://cde.nus.edu.sg/me/staff/chen-chao-yu-peter/">Peter C. Y. Chen</a>.</p></details>
        </div>
        <div><span class="date">Aug 2017 – Jul 2021</span><h3>BEng in Mechatronics Engineering</h3><p><a href="https://en.nwpu.edu.cn/">Northwestern Polytechnical University</a></p></div>
      </div>
    </section>
  </div>

  <section class="wrap block record" id="awards">
    <span id="-news" class="anchor"></span><span id="-honors-and-awards" class="anchor"></span>
    <h2>Awards and service</h2>
    <ul class="awards">
      <li><span class="date">Nov 2026</span>UNSW HDR Research Progress and Innovation Award</li>
      <li><span class="date">Apr 2025</span>IEEE Industry Applications Society Chapter Establishment Grant</li>
      <li><span class="date">Oct 2024</span>Best Oral Presentation Award, SRSE</li>
      <li><span class="date">Dec 2022</span>Outstanding Young Researcher Award, Khalifa University</li>
    </ul>
    <p>In 2024, I founded the IEEE Industry Applications Society ACT Student Branch Chapter and became its first chair.</p>
    <details><summary>Scholarships and other grants</summary>
      <p>UNSW Development and Research Training Grant (2025), UNSW PhD scholarship (2024), Khalifa University Master of Research and Teaching scholarship (2021) and NPU Outstanding Undergraduate Scholarships (2018 and 2019).</p>
    </details>
    <details id="-academic-services"><summary>Peer review and programme committees</summary>
      <p>I have reviewed for IEEE Transactions on Services Computing, IEEE Transactions on Computers, IEEE Open Journal of the Computer Society, IEEE Transactions on Emerging Topics in Computational Intelligence, Discover Computing and the Journal of Parallel and Distributed Computing.</p>
      <p>In 2024 I served on the programme committees of ICCAE, ICCRI and ICSCT.</p>
    </details>
    <details id="-skills"><summary>Technical skills</summary>
      <p>PowerFactory, SINCAL, SCADA and energy management systems for power networks. Python, MATLAB, C++, SQL and Databricks for modelling and data analysis. PyTorch, TensorFlow and scikit-learn for machine learning.</p>
    </details>
  </section>
</div>
