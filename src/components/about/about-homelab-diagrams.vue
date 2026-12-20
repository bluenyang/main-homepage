<template>
  <div class="space-y-8">
    <figure class="space-y-3">
      <figcaption>
        <h4 class="text-foreground font-sans text-base font-semibold">
          사이트 3곳을 WireGuard 하나로
        </h4>
        <p class="text-muted mt-1 font-sans text-sm leading-relaxed">
          홈 엣지 라우터가 허브이고, 원격 사이트·클라우드·모바일이 피어로 붙습니다. 사이트별 대역이
          겹치지 않아 NAT 없이 라우팅되고, 터널에는 상대 사이트 대역만 실어 인터넷 트래픽은 각
          회선으로 바로 나갑니다.
        </p>
      </figcaption>
      <div class="border-border bg-background overflow-x-auto rounded-xl border">
        <svg
          viewBox="0 0 880 560"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-labelledby="homelab-overview-title homelab-overview-desc"
          class="hl-dia"
          style="min-width: 880px"
        >
          <title id="homelab-overview-title">사이트 개요</title>
          <desc id="homelab-overview-desc">
            홈 사이트의 엣지 라우터를 WireGuard 허브로 두고 원격 사이트, 클라우드 사이트, 모바일
            기기가 피어로 붙는 구성.
          </desc>
          <defs>
            <marker
              id="homelab-overview-arrow"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" class="hl-head" />
            </marker>
            <marker
              id="homelab-overview-arrow-tunnel"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" class="hl-head-tunnel" />
            </marker>
            <marker
              id="homelab-overview-arrow-accent"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" class="hl-head-accent" />
            </marker>
          </defs>
          <rect width="100%" height="100%" class="hl-paper" />
          <rect x="24" y="32" width="392" height="288" rx="8" class="hl-zone" />
          <rect x="36" y="36" width="64" height="12" rx="2" class="hl-paper" />
          <text x="68.0" y="45" class="hl-eyebrow" text-anchor="middle">HOME SITE</text>
          <rect x="464" y="32" width="392" height="288" rx="8" class="hl-zone" />
          <rect x="476" y="36" width="76" height="12" rx="2" class="hl-paper" />
          <text x="514.0" y="45" class="hl-eyebrow" text-anchor="middle">REMOTE SITE</text>
          <rect x="464" y="352" width="392" height="112" rx="8" class="hl-zone" />
          <rect x="476" y="356" width="72" height="12" rx="2" class="hl-paper" />
          <text x="512.0" y="365" class="hl-eyebrow" text-anchor="middle">CLOUD SITE</text>
          <path
            d="M 248,164 H 236 Q 228,164 228,156 V 108 Q 228,100 220,100 H 208"
            class="hl-line"
            marker-end="url(#homelab-overview-arrow)"
          />
          <path
            d="M 248,196 H 236 Q 228,196 228,204 V 248 Q 228,256 220,256 H 208"
            class="hl-line"
            marker-end="url(#homelab-overview-arrow)"
          />
          <path
            d="M 632,164 H 652 Q 660,164 660,156 V 108 Q 660,100 668,100 H 688"
            class="hl-line"
            marker-end="url(#homelab-overview-arrow)"
          />
          <path
            d="M 632,196 H 652 Q 660,196 660,204 V 252 Q 660,260 668,260 H 688"
            class="hl-line"
            marker-end="url(#homelab-overview-arrow)"
          />
          <path d="M 632,412 H 688" class="hl-line" marker-end="url(#homelab-overview-arrow)" />
          <path
            d="M 488,180 H 392"
            class="hl-line hl-line-tunnel"
            marker-end="url(#homelab-overview-arrow-tunnel)"
          />
          <path
            d="M 488,412 H 448 Q 440,412 440,404 V 208 Q 440,200 432,200 H 392"
            class="hl-line hl-line-tunnel"
            marker-end="url(#homelab-overview-arrow-tunnel)"
          />
          <path
            d="M 320,376 V 224"
            class="hl-line hl-line-tunnel"
            marker-end="url(#homelab-overview-arrow-tunnel)"
          />
          <rect x="420.0" y="160" width="40" height="12" rx="2" class="hl-paper" />
          <text x="440" y="169" class="hl-label" text-anchor="middle">SPLIT</text>
          <rect x="447.0" y="330" width="40" height="12" rx="2" class="hl-paper" />
          <text x="467" y="339" class="hl-label" text-anchor="middle">SPLIT</text>
          <rect x="328.0" y="342" width="32" height="12" rx="2" class="hl-paper" />
          <text x="344" y="351" class="hl-label" text-anchor="middle">PEER</text>
          <rect x="48" y="64" width="160" height="72" rx="6" class="hl-paper" />
          <rect x="48" y="64" width="160" height="72" rx="6" class="hl-node hl-node-srv" />
          <rect x="56" y="70" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-srv" />
          <text x="68.0" y="79" class="hl-tag hl-tag-srv" text-anchor="middle">SRV</text>
          <text x="128.0" y="93.5" class="hl-name" text-anchor="middle">서버 2대</text>
          <text x="128.0" y="107.5" class="hl-sub" text-anchor="middle">server VLAN</text>
          <text x="128.0" y="121.5" class="hl-sub" text-anchor="middle">proxy · apps</text>
          <rect x="48" y="224" width="160" height="64" rx="6" class="hl-paper" />
          <rect x="48" y="224" width="160" height="64" rx="6" class="hl-node hl-node-client" />
          <rect x="56" y="230" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-client" />
          <text x="68.0" y="239" class="hl-tag hl-tag-client" text-anchor="middle">CLI</text>
          <text x="128.0" y="256.5" class="hl-name" text-anchor="middle">개인 기기</text>
          <text x="128.0" y="270.5" class="hl-sub" text-anchor="middle">client VLAN</text>
          <rect x="248" y="136" width="144" height="88" rx="6" class="hl-paper" />
          <rect x="248" y="136" width="144" height="88" rx="6" class="hl-node hl-node-accent" />
          <rect x="256" y="142" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-accent" />
          <text x="268.0" y="151" class="hl-tag hl-tag-accent" text-anchor="middle">HUB</text>
          <text x="320.0" y="173.5" class="hl-name" text-anchor="middle">엣지 라우터</text>
          <text x="320.0" y="187.5" class="hl-sub" text-anchor="middle">OpenWrt</text>
          <text x="320.0" y="201.5" class="hl-sub" text-anchor="middle">WG hub · DDNS</text>
          <rect x="248" y="376" width="144" height="56" rx="6" class="hl-paper" />
          <rect x="248" y="376" width="144" height="56" rx="6" class="hl-node hl-node-ext" />
          <rect x="256" y="382" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-ext" />
          <text x="268.0" y="391" class="hl-tag hl-tag-ext" text-anchor="middle">EXT</text>
          <text x="320.0" y="404.5" class="hl-name" text-anchor="middle">모바일</text>
          <text x="320.0" y="418.5" class="hl-sub" text-anchor="middle">VPN client</text>
          <rect x="488" y="148" width="144" height="64" rx="6" class="hl-paper" />
          <rect x="488" y="148" width="144" height="64" rx="6" class="hl-node hl-node-srv" />
          <rect x="496" y="154" width="32" height="12" rx="2" class="hl-tagbox hl-tagbox-srv" />
          <text x="512.0" y="163" class="hl-tag hl-tag-srv" text-anchor="middle">EDGE</text>
          <text x="560.0" y="180.5" class="hl-name" text-anchor="middle">사이트 라우터</text>
          <text x="560.0" y="194.5" class="hl-sub" text-anchor="middle">WG client</text>
          <rect x="688" y="64" width="144" height="72" rx="6" class="hl-paper" />
          <rect x="688" y="64" width="144" height="72" rx="6" class="hl-node hl-node-srv" />
          <rect x="696" y="70" width="20" height="12" rx="2" class="hl-tagbox hl-tagbox-srv" />
          <text x="706.0" y="79" class="hl-tag hl-tag-srv" text-anchor="middle">HV</text>
          <text x="760.0" y="93.5" class="hl-name" text-anchor="middle">하이퍼바이저</text>
          <text x="760.0" y="107.5" class="hl-sub" text-anchor="middle">server VLAN</text>
          <text x="760.0" y="121.5" class="hl-sub" text-anchor="middle">routed VM net</text>
          <rect x="688" y="224" width="144" height="72" rx="6" class="hl-paper" />
          <rect x="688" y="224" width="144" height="72" rx="6" class="hl-node hl-node-client" />
          <rect x="696" y="230" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-client" />
          <text x="708.0" y="239" class="hl-tag hl-tag-client" text-anchor="middle">CLI</text>
          <text x="760.0" y="253.5" class="hl-name" text-anchor="middle">개발 기기</text>
          <text x="760.0" y="267.5" class="hl-sub" text-anchor="middle">laptop</text>
          <text x="760.0" y="281.5" class="hl-sub" text-anchor="middle">dev box</text>
          <rect x="488" y="384" width="144" height="56" rx="6" class="hl-paper" />
          <rect x="488" y="384" width="144" height="56" rx="6" class="hl-node hl-node-srv" />
          <rect x="496" y="390" width="20" height="12" rx="2" class="hl-tagbox hl-tagbox-srv" />
          <text x="506.0" y="399" class="hl-tag hl-tag-srv" text-anchor="middle">GW</text>
          <text x="560.0" y="412.5" class="hl-name" text-anchor="middle">WG 게이트웨이</text>
          <text x="560.0" y="426.5" class="hl-sub" text-anchor="middle">cloud VM</text>
          <rect x="688" y="384" width="144" height="56" rx="6" class="hl-paper" />
          <rect x="688" y="384" width="144" height="56" rx="6" class="hl-node hl-node-srv" />
          <rect x="696" y="390" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-srv" />
          <text x="708.0" y="399" class="hl-tag hl-tag-srv" text-anchor="middle">NET</text>
          <text x="760.0" y="412.5" class="hl-name" text-anchor="middle">앱 · DB</text>
          <text x="760.0" y="426.5" class="hl-sub" text-anchor="middle">private subnet</text>
          <line x1="24" y1="496" x2="856" y2="496" class="hl-rule" />
          <text x="24" y="512" class="hl-eyebrow hl-legend-title">LEGEND</text>
          <rect x="24" y="524" width="14" height="10" rx="2" class="hl-node hl-node-accent" />
          <text x="44" y="533" class="hl-legend">허브</text>
          <rect x="92" y="524" width="14" height="10" rx="2" class="hl-node hl-node-srv" />
          <text x="112" y="533" class="hl-legend">라우터 · 서버</text>
          <rect x="220" y="524" width="14" height="10" rx="2" class="hl-node hl-node-client" />
          <text x="240" y="533" class="hl-legend">클라이언트</text>
          <rect x="324" y="524" width="14" height="10" rx="2" class="hl-node hl-node-ext" />
          <text x="344" y="533" class="hl-legend">외부 기기</text>
          <line
            x1="424"
            y1="529"
            x2="452"
            y2="529"
            class="hl-line hl-line-tunnel"
            marker-end="url(#homelab-overview-arrow-tunnel)"
          />
          <text x="460" y="533" class="hl-legend">WireGuard 터널</text>
          <line
            x1="580"
            y1="529"
            x2="608"
            y2="529"
            class="hl-line"
            marker-end="url(#homelab-overview-arrow)"
          />
          <text x="616" y="533" class="hl-legend">LAN 라우팅</text>
        </svg>
      </div>
    </figure>
    <figure class="space-y-3">
      <figcaption>
        <h4 class="text-foreground font-sans text-base font-semibold">
          진입점으로 공개 여부를 나눔
        </h4>
        <p class="text-muted mt-1 font-sans text-sm leading-relaxed">
          포트포워딩은 공개 진입점으로만 갑니다. 진입점을 지정하지 않은 서비스는 접근 제어가 걸린
          내부 진입점에만 붙어 실수로 공개되지 않고, 관리 화면은 외부에서 경로 자체가 없습니다.
        </p>
      </figcaption>
      <div class="border-border bg-background overflow-x-auto rounded-xl border">
        <svg
          viewBox="0 0 880 584"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-labelledby="homelab-exposure-title homelab-exposure-desc"
          class="hl-dia"
          style="min-width: 880px"
        >
          <title id="homelab-exposure-title">서비스 외부 노출 경로</title>
          <desc id="homelab-exposure-desc">
            외부 요청은 엣지 라우터 포트포워딩을 거쳐 공개 진입점으로, 내부 요청은 내부 DNS를 거쳐
            접근 제어가 걸린 내부 진입점으로 들어가는 경로.
          </desc>
          <defs>
            <marker
              id="homelab-exposure-arrow"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" class="hl-head" />
            </marker>
            <marker
              id="homelab-exposure-arrow-tunnel"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" class="hl-head-tunnel" />
            </marker>
            <marker
              id="homelab-exposure-arrow-accent"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" class="hl-head-accent" />
            </marker>
          </defs>
          <rect width="100%" height="100%" class="hl-paper" />
          <rect x="408" y="96" width="240" height="312" rx="8" class="hl-zone" />
          <rect x="420" y="100" width="144" height="12" rx="2" class="hl-paper" />
          <text x="492.0" y="109" class="hl-eyebrow" text-anchor="middle">
            REVERSE PROXY · TRAEFIK
          </text>
          <path
            d="M 96,128 V 80"
            class="hl-line hl-line-dashed"
            marker-end="url(#homelab-exposure-arrow)"
          />
          <path d="M 168,156 H 216" class="hl-line" marker-end="url(#homelab-exposure-arrow)" />
          <path
            d="M 368,156 H 432"
            class="hl-line hl-line-accent"
            marker-end="url(#homelab-exposure-arrow-accent)"
          />
          <path d="M 624,156 H 696" class="hl-line" marker-end="url(#homelab-exposure-arrow)" />
          <path
            d="M 168,332 H 284 Q 292,332 292,324 V 184"
            class="hl-line"
            marker-end="url(#homelab-exposure-arrow)"
          />
          <path d="M 168,356 H 432" class="hl-line" marker-end="url(#homelab-exposure-arrow)" />
          <path d="M 624,344 H 696" class="hl-line" marker-end="url(#homelab-exposure-arrow)" />
          <path
            d="M 96,372 V 420"
            class="hl-line hl-line-dashed"
            marker-end="url(#homelab-exposure-arrow)"
          />
          <rect x="104.0" y="98" width="44" height="12" rx="2" class="hl-paper" />
          <text x="126" y="107" class="hl-label" text-anchor="middle">LOOKUP</text>
          <rect x="172.0" y="138" width="40" height="12" rx="2" class="hl-paper" />
          <text x="192" y="147" class="hl-label" text-anchor="middle">HTTPS</text>
          <rect x="384.0" y="138" width="32" height="12" rx="2" class="hl-paper" />
          <text x="400" y="147" class="hl-label hl-label-accent" text-anchor="middle">DNAT</text>
          <rect x="640.0" y="138" width="40" height="12" rx="2" class="hl-paper" />
          <text x="660" y="147" class="hl-label" text-anchor="middle">ROUTE</text>
          <rect x="300.0" y="248" width="52" height="12" rx="2" class="hl-paper" />
          <text x="326" y="257" class="hl-label" text-anchor="middle">HAIRPIN</text>
          <rect x="248.0" y="364" width="84" height="12" rx="2" class="hl-paper" />
          <text x="290" y="373" class="hl-label" text-anchor="middle">INTERNAL NAME</text>
          <rect x="640.0" y="326" width="40" height="12" rx="2" class="hl-paper" />
          <text x="660" y="335" class="hl-label" text-anchor="middle">ROUTE</text>
          <rect x="104.0" y="390" width="44" height="12" rx="2" class="hl-paper" />
          <text x="126" y="399" class="hl-label" text-anchor="middle">LOOKUP</text>
          <rect x="24" y="24" width="144" height="56" rx="6" class="hl-paper" />
          <rect x="24" y="24" width="144" height="56" rx="6" class="hl-node hl-node-ext" />
          <rect x="32" y="30" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-ext" />
          <text x="44.0" y="39" class="hl-tag hl-tag-ext" text-anchor="middle">DNS</text>
          <text x="96.0" y="52.5" class="hl-name" text-anchor="middle">공개 DNS</text>
          <text x="96.0" y="66.5" class="hl-sub" text-anchor="middle">public records</text>
          <rect x="24" y="128" width="144" height="56" rx="6" class="hl-paper" />
          <rect x="24" y="128" width="144" height="56" rx="6" class="hl-node hl-node-ext" />
          <rect x="32" y="134" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-ext" />
          <text x="44.0" y="143" class="hl-tag hl-tag-ext" text-anchor="middle">EXT</text>
          <text x="96.0" y="156.5" class="hl-name" text-anchor="middle">외부 사용자</text>
          <text x="96.0" y="170.5" class="hl-sub" text-anchor="middle">internet</text>
          <rect x="216" y="128" width="152" height="56" rx="6" class="hl-paper" />
          <rect x="216" y="128" width="152" height="56" rx="6" class="hl-node hl-node-srv" />
          <rect x="224" y="134" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-srv" />
          <text x="236.0" y="143" class="hl-tag hl-tag-srv" text-anchor="middle">NAT</text>
          <text x="292.0" y="156.5" class="hl-name" text-anchor="middle">엣지 라우터</text>
          <text x="292.0" y="170.5" class="hl-sub" text-anchor="middle">port forward</text>
          <rect x="432" y="128" width="192" height="56" rx="6" class="hl-paper" />
          <rect x="432" y="128" width="192" height="56" rx="6" class="hl-node hl-node-accent" />
          <rect x="440" y="134" width="20" height="12" rx="2" class="hl-tagbox hl-tagbox-accent" />
          <text x="450.0" y="143" class="hl-tag hl-tag-accent" text-anchor="middle">EP</text>
          <text x="528.0" y="156.5" class="hl-name" text-anchor="middle">공개 진입점</text>
          <text x="528.0" y="170.5" class="hl-sub" text-anchor="middle">public routes only</text>
          <rect x="696" y="124" width="160" height="64" rx="6" class="hl-paper" />
          <rect x="696" y="124" width="160" height="64" rx="6" class="hl-node hl-node-srv" />
          <rect x="704" y="130" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-srv" />
          <text x="716.0" y="139" class="hl-tag hl-tag-srv" text-anchor="middle">APP</text>
          <text x="776.0" y="156.5" class="hl-name" text-anchor="middle">공개 서비스</text>
          <text x="776.0" y="170.5" class="hl-sub" text-anchor="middle">explicit opt-in</text>
          <rect x="24" y="316" width="144" height="56" rx="6" class="hl-paper" />
          <rect x="24" y="316" width="144" height="56" rx="6" class="hl-node hl-node-client" />
          <rect x="32" y="322" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-client" />
          <text x="44.0" y="331" class="hl-tag hl-tag-client" text-anchor="middle">CLI</text>
          <text x="96.0" y="344.5" class="hl-name" text-anchor="middle">LAN · VPN 기기</text>
          <text x="96.0" y="358.5" class="hl-sub" text-anchor="middle">all sites</text>
          <rect x="432" y="312" width="192" height="64" rx="6" class="hl-paper" />
          <rect x="432" y="312" width="192" height="64" rx="6" class="hl-node hl-node-srv" />
          <rect x="440" y="318" width="20" height="12" rx="2" class="hl-tagbox hl-tagbox-srv" />
          <text x="450.0" y="327" class="hl-tag hl-tag-srv" text-anchor="middle">EP</text>
          <text x="528.0" y="337.5" class="hl-name" text-anchor="middle">내부 진입점</text>
          <text x="528.0" y="351.5" class="hl-sub" text-anchor="middle">access controlled</text>
          <text x="528.0" y="365.5" class="hl-sub" text-anchor="middle">default entrypoint</text>
          <rect x="696" y="312" width="160" height="64" rx="6" class="hl-paper" />
          <rect x="696" y="312" width="160" height="64" rx="6" class="hl-node hl-node-srv" />
          <rect x="704" y="318" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-srv" />
          <text x="716.0" y="327" class="hl-tag hl-tag-srv" text-anchor="middle">APP</text>
          <text x="776.0" y="337.5" class="hl-name" text-anchor="middle">관리 서비스</text>
          <text x="776.0" y="351.5" class="hl-sub" text-anchor="middle">admin consoles</text>
          <text x="776.0" y="365.5" class="hl-sub" text-anchor="middle">internal only</text>
          <rect x="24" y="420" width="144" height="64" rx="6" class="hl-paper" />
          <rect x="24" y="420" width="144" height="64" rx="6" class="hl-node hl-node-store" />
          <rect x="32" y="426" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-store" />
          <text x="44.0" y="435" class="hl-tag hl-tag-store" text-anchor="middle">DNS</text>
          <text x="96.0" y="445.5" class="hl-name" text-anchor="middle">내부 DNS</text>
          <text x="96.0" y="459.5" class="hl-sub" text-anchor="middle">dnsmasq</text>
          <text x="96.0" y="473.5" class="hl-sub" text-anchor="middle">split-horizon</text>
          <line x1="24" y1="520" x2="856" y2="520" class="hl-rule" />
          <text x="24" y="536" class="hl-eyebrow hl-legend-title">LEGEND</text>
          <rect x="24" y="548" width="14" height="10" rx="2" class="hl-node hl-node-accent" />
          <text x="44" y="557" class="hl-legend">공개 진입점</text>
          <rect x="136" y="548" width="14" height="10" rx="2" class="hl-node hl-node-srv" />
          <text x="156" y="557" class="hl-legend">라우터 · 서비스</text>
          <rect x="276" y="548" width="14" height="10" rx="2" class="hl-node hl-node-client" />
          <text x="296" y="557" class="hl-legend">내부 기기</text>
          <rect x="376" y="548" width="14" height="10" rx="2" class="hl-node hl-node-ext" />
          <text x="396" y="557" class="hl-legend">외부</text>
          <rect x="444" y="548" width="14" height="10" rx="2" class="hl-node hl-node-store" />
          <text x="464" y="557" class="hl-legend">DNS</text>
          <line
            x1="512"
            y1="553"
            x2="540"
            y2="553"
            class="hl-line hl-line-accent"
            marker-end="url(#homelab-exposure-arrow-accent)"
          />
          <text x="548" y="557" class="hl-legend">외부 요청</text>
          <line
            x1="628"
            y1="553"
            x2="656"
            y2="553"
            class="hl-line hl-line-dashed"
            marker-end="url(#homelab-exposure-arrow)"
          />
          <text x="664" y="557" class="hl-legend">DNS 조회</text>
        </svg>
      </div>
    </figure>
    <figure class="space-y-3">
      <figcaption>
        <h4 class="text-foreground font-sans text-base font-semibold">서버 역할 분리</h4>
        <p class="text-muted mt-1 font-sans text-sm leading-relaxed">
          서버 1은 Traefik과 내부 DNS를, 서버 2는 앱·인증·데이터를 맡습니다. 서버 2의 컨테이너는
          traefik-kop으로 라우트를 등록하고, 인증서는 DNS-01 와일드카드로 발급합니다.
        </p>
      </figcaption>
      <div class="border-border bg-background overflow-x-auto rounded-xl border">
        <svg
          viewBox="0 0 880 384"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-labelledby="homelab-services-title homelab-services-desc"
          class="hl-dia"
          style="min-width: 880px"
        >
          <title id="homelab-services-title">서버 역할 · 서비스 구성</title>
          <desc id="homelab-services-desc">
            서버 1은 리버스 프록시와 서비스 레지스트리를, 서버 2는 앱 서비스와 OIDC, 통합 데이터
            계층을 맡는 구성.
          </desc>
          <defs>
            <marker
              id="homelab-services-arrow"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" class="hl-head" />
            </marker>
            <marker
              id="homelab-services-arrow-tunnel"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" class="hl-head-tunnel" />
            </marker>
            <marker
              id="homelab-services-arrow-accent"
              markerWidth="8"
              markerHeight="6"
              refX="7"
              refY="3"
              orient="auto"
            >
              <polygon points="0 0, 8 3, 0 6" class="hl-head-accent" />
            </marker>
          </defs>
          <rect width="100%" height="100%" class="hl-paper" />
          <rect x="24" y="32" width="240" height="248" rx="8" class="hl-zone" />
          <rect x="36" y="36" width="116" height="12" rx="2" class="hl-paper" />
          <text x="94.0" y="45" class="hl-eyebrow" text-anchor="middle">SERVER 1 · INGRESS</text>
          <rect x="312" y="32" width="544" height="248" rx="8" class="hl-zone" />
          <rect x="324" y="36" width="140" height="12" rx="2" class="hl-paper" />
          <text x="394.0" y="45" class="hl-eyebrow" text-anchor="middle">
            SERVER 2 · APPS & DATA
          </text>
          <path d="M 240,100 H 336" class="hl-line" marker-end="url(#homelab-services-arrow)" />
          <path d="M 568,100 H 616" class="hl-line" marker-end="url(#homelab-services-arrow)" />
          <path d="M 412,136 V 200" class="hl-line" marker-end="url(#homelab-services-arrow)" />
          <path d="M 540,136 V 200" class="hl-line" marker-end="url(#homelab-services-arrow)" />
          <path
            d="M 556,136 V 160 Q 556,168 564,168 H 748 Q 756,168 756,176 V 200"
            class="hl-line"
            marker-end="url(#homelab-services-arrow)"
          />
          <path
            d="M 336,124 H 296 Q 288,124 288,132 V 200 Q 288,208 280,208 H 240"
            class="hl-line hl-line-dashed"
            marker-end="url(#homelab-services-arrow)"
          />
          <path d="M 144,176 V 136" class="hl-line" marker-end="url(#homelab-services-arrow)" />
          <rect x="268.0" y="82" width="40" height="12" rx="2" class="hl-paper" />
          <text x="288" y="91" class="hl-label" text-anchor="middle">ROUTE</text>
          <rect x="296.0" y="160" width="28" height="12" rx="2" class="hl-paper" />
          <text x="310" y="169" class="hl-label" text-anchor="middle">KOP</text>
          <rect x="152.0" y="150" width="56" height="12" rx="2" class="hl-paper" />
          <text x="180" y="159" class="hl-label" text-anchor="middle">PROVIDER</text>
          <rect x="48" y="64" width="192" height="72" rx="6" class="hl-paper" />
          <rect x="48" y="64" width="192" height="72" rx="6" class="hl-node hl-node-accent" />
          <rect x="56" y="70" width="20" height="12" rx="2" class="hl-tagbox hl-tagbox-accent" />
          <text x="66.0" y="79" class="hl-tag hl-tag-accent" text-anchor="middle">RP</text>
          <text x="144.0" y="93.5" class="hl-name" text-anchor="middle">Traefik</text>
          <text x="144.0" y="107.5" class="hl-sub" text-anchor="middle">reverse proxy</text>
          <text x="144.0" y="121.5" class="hl-sub" text-anchor="middle">ACME DNS-01</text>
          <rect x="48" y="176" width="192" height="64" rx="6" class="hl-paper" />
          <rect x="48" y="176" width="192" height="64" rx="6" class="hl-node hl-node-store" />
          <rect x="56" y="182" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-store" />
          <text x="68.0" y="191" class="hl-tag hl-tag-store" text-anchor="middle">REG</text>
          <text x="144.0" y="208.5" class="hl-name" text-anchor="middle">서비스 레지스트리</text>
          <text x="144.0" y="222.5" class="hl-sub" text-anchor="middle">Valkey · traefik-kop</text>
          <rect x="336" y="64" width="232" height="72" rx="6" class="hl-paper" />
          <rect x="336" y="64" width="232" height="72" rx="6" class="hl-node hl-node-srv" />
          <rect x="344" y="70" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-srv" />
          <text x="356.0" y="79" class="hl-tag hl-tag-srv" text-anchor="middle">APP</text>
          <text x="452.0" y="93.5" class="hl-name" text-anchor="middle">앱 서비스</text>
          <text x="452.0" y="107.5" class="hl-sub" text-anchor="middle">AFFiNE · Directus</text>
          <text x="452.0" y="121.5" class="hl-sub" text-anchor="middle">croffle · bots</text>
          <rect x="616" y="64" width="216" height="72" rx="6" class="hl-paper" />
          <rect x="616" y="64" width="216" height="72" rx="6" class="hl-node hl-node-srv" />
          <rect x="624" y="70" width="32" height="12" rx="2" class="hl-tagbox hl-tagbox-srv" />
          <text x="640.0" y="79" class="hl-tag hl-tag-srv" text-anchor="middle">AUTH</text>
          <text x="724.0" y="100.5" class="hl-name" text-anchor="middle">OIDC SSO</text>
          <text x="724.0" y="114.5" class="hl-sub" text-anchor="middle">Dex</text>
          <rect x="336" y="200" width="152" height="56" rx="6" class="hl-paper" />
          <rect x="336" y="200" width="152" height="56" rx="6" class="hl-node hl-node-store" />
          <rect x="344" y="206" width="20" height="12" rx="2" class="hl-tagbox hl-tagbox-store" />
          <text x="354.0" y="215" class="hl-tag hl-tag-store" text-anchor="middle">DB</text>
          <text x="412.0" y="228.5" class="hl-name" text-anchor="middle">PostgreSQL</text>
          <text x="412.0" y="242.5" class="hl-sub" text-anchor="middle">pgvector</text>
          <rect x="508" y="200" width="152" height="56" rx="6" class="hl-paper" />
          <rect x="508" y="200" width="152" height="56" rx="6" class="hl-node hl-node-store" />
          <rect x="516" y="206" width="20" height="12" rx="2" class="hl-tagbox hl-tagbox-store" />
          <text x="526.0" y="215" class="hl-tag hl-tag-store" text-anchor="middle">KV</text>
          <text x="584.0" y="228.5" class="hl-name" text-anchor="middle">Valkey</text>
          <text x="584.0" y="242.5" class="hl-sub" text-anchor="middle">cache · queue</text>
          <rect x="680" y="200" width="152" height="56" rx="6" class="hl-paper" />
          <rect x="680" y="200" width="152" height="56" rx="6" class="hl-node hl-node-store" />
          <rect x="688" y="206" width="24" height="12" rx="2" class="hl-tagbox hl-tagbox-store" />
          <text x="700.0" y="215" class="hl-tag hl-tag-store" text-anchor="middle">OBJ</text>
          <text x="756.0" y="228.5" class="hl-name" text-anchor="middle">MinIO</text>
          <text x="756.0" y="242.5" class="hl-sub" text-anchor="middle">object storage</text>
          <line x1="24" y1="304" x2="856" y2="304" class="hl-rule" />
          <text x="24" y="320" class="hl-eyebrow hl-legend-title">LEGEND</text>
          <rect x="24" y="332" width="14" height="10" rx="2" class="hl-node hl-node-accent" />
          <text x="44" y="341" class="hl-legend">진입점</text>
          <rect x="104" y="332" width="14" height="10" rx="2" class="hl-node hl-node-srv" />
          <text x="124" y="341" class="hl-legend">서비스</text>
          <rect x="184" y="332" width="14" height="10" rx="2" class="hl-node hl-node-store" />
          <text x="204" y="341" class="hl-legend">저장소 · 레지스트리</text>
          <line
            x1="348"
            y1="337"
            x2="376"
            y2="337"
            class="hl-line"
            marker-end="url(#homelab-services-arrow)"
          />
          <text x="384" y="341" class="hl-legend">요청 · 의존</text>
          <line
            x1="480"
            y1="337"
            x2="508"
            y2="337"
            class="hl-line hl-line-dashed"
            marker-end="url(#homelab-services-arrow)"
          />
          <text x="516" y="341" class="hl-legend">라우트 등록</text>
        </svg>
      </div>
    </figure>
  </div>
</template>

<style>
  .hl-dia {
    display: block;
    width: 100%;
    height: auto;
  }
  .hl-dia .hl-paper {
    fill: var(--background);
  }
  .hl-dia .hl-zone {
    fill: color-mix(in oklch, var(--foreground) 3%, transparent);
    stroke: color-mix(in oklch, var(--foreground) 18%, transparent);
    stroke-width: 0.8;
  }
  .hl-dia .hl-rule {
    stroke: color-mix(in oklch, var(--foreground) 14%, transparent);
    stroke-width: 0.8;
  }
  .hl-dia .hl-node {
    stroke-width: 1;
  }
  .hl-dia .hl-node-srv {
    fill: var(--surface);
    stroke: var(--foreground);
  }
  .hl-dia .hl-node-accent {
    fill: color-mix(in oklch, var(--accent) 12%, var(--background));
    stroke: var(--accent);
    stroke-width: 1.2;
  }
  .hl-dia .hl-node-client {
    fill: color-mix(in oklch, var(--muted) 12%, var(--background));
    stroke: var(--muted);
  }
  .hl-dia .hl-node-ext {
    fill: color-mix(in oklch, var(--foreground) 3%, var(--background));
    stroke: color-mix(in oklch, var(--foreground) 35%, var(--background));
    stroke-dasharray: 4 3;
  }
  .hl-dia .hl-node-store {
    fill: color-mix(in oklch, var(--foreground) 6%, var(--background));
    stroke: var(--muted);
  }
  .hl-dia .hl-tagbox {
    fill: none;
    stroke-width: 0.8;
    stroke: color-mix(in oklch, var(--foreground) 45%, transparent);
  }
  .hl-dia .hl-tagbox-accent {
    stroke: color-mix(in oklch, var(--accent) 60%, transparent);
  }
  .hl-dia text {
    font-family:
      'Pretendard Variable', Pretendard, 'Noto Sans KR', ui-sans-serif, system-ui, sans-serif;
  }
  .hl-dia .hl-tag,
  .hl-dia .hl-sub,
  .hl-dia .hl-label,
  .hl-dia .hl-eyebrow {
    font-family: ui-monospace, SFMono-Regular, Menlo, Consolas, 'Liberation Mono', monospace;
  }
  .hl-dia .hl-tag {
    font-size: 7.5px;
    letter-spacing: 0.08em;
    fill: var(--foreground);
  }
  .hl-dia .hl-tag-accent {
    fill: var(--accent);
  }
  .hl-dia .hl-name {
    font-size: 13px;
    font-weight: 600;
    fill: var(--foreground);
  }
  .hl-dia .hl-sub {
    font-size: 10px;
    fill: var(--muted);
  }
  .hl-dia .hl-label {
    font-size: 8.5px;
    letter-spacing: 0.06em;
    fill: var(--muted);
  }
  .hl-dia .hl-label-accent {
    fill: var(--accent);
  }
  .hl-dia .hl-eyebrow {
    font-size: 7.5px;
    letter-spacing: 0.14em;
    fill: var(--muted);
  }
  .hl-dia .hl-legend-title {
    font-size: 8px;
    letter-spacing: 0.18em;
  }
  .hl-dia .hl-legend {
    font-size: 12px;
    font-weight: 500;
    fill: var(--muted);
  }
  .hl-dia .hl-line {
    fill: none;
    stroke: var(--muted);
    stroke-width: 1.2;
  }
  .hl-dia .hl-line-tunnel {
    stroke: var(--foreground);
    stroke-width: 1.6;
  }
  .hl-dia .hl-line-accent {
    stroke: var(--accent);
    stroke-width: 1.5;
  }
  .hl-dia .hl-line-dashed {
    stroke-width: 1;
    stroke-dasharray: 4 3;
  }
  .hl-dia .hl-head {
    fill: var(--muted);
  }
  .hl-dia .hl-head-tunnel {
    fill: var(--foreground);
  }
  .hl-dia .hl-head-accent {
    fill: var(--accent);
  }
</style>
