/* Hollis Marine — buoy fleet: 16 cutout platforms, filters, paging, spec sheet */
(function () {
  'use strict';

  var svgOpen = '<svg viewBox="0 0 120 200" role="img" aria-hidden="true" fill="none">';

  var ART = {
    spar: function () {
      return svgOpen +
        '<defs><linearGradient id="sp1" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0" stop-color="#94a3b8"/><stop offset=".42" stop-color="#f8fafc"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs>' +
        '<path d="M60 152v48" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4"/>' +
        '<path d="M60 30v92" stroke="#475569" stroke-width="2.4"/>' +
        '<path d="M60 52l-13-8M60 52l13-8M60 74l-10-7M60 74l10-7" stroke="#94a3b8" stroke-width="1.1"/>' +
        '<rect x="40" y="24" width="40" height="5" rx="1" fill="#0e7490"/>' +
        '<rect x="42" y="25.6" width="36" height="1.8" fill="#22d3ee" opacity=".55"/>' +
        '<path d="M52 30h16v6H52z" fill="#e2e8f0" stroke="#94a3b8" stroke-width=".7"/>' +
        '<path d="M60 16v8" stroke="#22d3ee" stroke-width="1.4"/><circle cx="60" cy="14" r="2" fill="#22d3ee"/>' +
        '<path d="M47 92c0-8 5.8-13 13-13s13 5 13 13v42c0 12-5.8 20-13 20s-13-8-13-20z" fill="url(#sp1)" stroke="#64748b" stroke-width="1.2"/>' +
        '<path d="M47 106h26M47 124h26" stroke="#cbd5e1" stroke-width="1"/>' +
        '<rect x="47" y="112" width="26" height="6" fill="#f43f5e"/>' +
        '<ellipse cx="60" cy="151" rx="17" ry="4.4" fill="#334155" opacity=".5"/>' +
        '<ellipse cx="60" cy="150" rx="13" ry="3" fill="#f1f5f9" stroke="#64748b" stroke-width=".8"/>' +
        '<circle cx="60" cy="20" r="7" fill="#22d3ee" opacity=".12"/>' +
        '</svg>';
    },
    torus: function () {
      return svgOpen +
        '<defs><linearGradient id="to1" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0" stop-color="#f8fafc"/><stop offset=".55" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs>' +
        '<path d="M60 128v72" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4"/>' +
        '<ellipse cx="60" cy="110" rx="44" ry="17" stroke="url(#to1)" stroke-width="13"/>' +
        '<ellipse cx="60" cy="110" rx="44" ry="17" stroke="#94a3b8" stroke-width=".8" opacity=".7"/>' +
        '<ellipse cx="60" cy="102" rx="31" ry="9" stroke="#f8fafc" stroke-width="1.4" opacity=".6"/>' +
        '<path d="M60 94V50" stroke="#475569" stroke-width="2"/>' +
        '<path d="M60 62l10-7M60 62l-10-7" stroke="#94a3b8" stroke-width=".9"/>' +
        '<path d="M52 50h16v5H52z" fill="#e2e8f0" stroke="#94a3b8" stroke-width=".7"/>' +
        '<rect x="56" y="38" width="8" height="12" rx="2" fill="#0e7490"/>' +
        '<circle cx="60" cy="32" r="2.2" fill="#22d3ee"/>' +
        '<path d="M60 40v-6" stroke="#22d3ee" stroke-width="1"/>' +
        '<rect x="24" y="103" width="16" height="12" rx="3" fill="#f43f5e"/>' +
        '<path d="M60 120c0 10 4 18 4 26" stroke="#22d3ee" stroke-width="1" opacity=".7"/>' +
        '<circle cx="64" cy="152" r="4.6" stroke="#0e7490" stroke-width="1.2"/>' +
        '</svg>';
    },
    glider: function () {
      return svgOpen +
        '<defs><linearGradient id="gl1" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0" stop-color="#94a3b8"/><stop offset=".5" stop-color="#f8fafc"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs>' +
        '<path d="M18 116l30-6h24l30 6-30 8H48z" fill="url(#gl1)" stroke="#64748b" stroke-width="1"/>' +
        '<path d="M34 118l12 4M86 118l-12 4" stroke="#94a3b8" stroke-width=".8"/>' +
        '<ellipse cx="60" cy="114" rx="26" ry="8" fill="#f1f5f9" stroke="#64748b" stroke-width="1.1"/>' +
        '<path d="M43 111h34" stroke="#cbd5e1" stroke-width=".9"/>' +
        '<rect x="52" y="106" width="16" height="5" rx="1" fill="#0e7490"/>' +
        '<rect x="54" y="107" width="12" height="1.6" fill="#22d3ee" opacity=".6"/>' +
        '<path d="M60 82v24" stroke="#475569" stroke-width="1.8"/>' +
        '<path d="M54 84h12v4H54z" fill="#e2e8f0" stroke="#94a3b8" stroke-width=".6"/>' +
        '<path d="M60 82V66" stroke="#22d3ee" stroke-width="1.2"/>' +
        '<circle cx="60" cy="63" r="2.2" fill="#22d3ee"/>' +
        '<path d="M60 66l-14-6" stroke="#94a3b8" stroke-width=".8"/>' +
        '<path d="M60 124c0 12-6 20-6 34" stroke="#0e7490" stroke-width="1" stroke-dasharray="3 3" opacity=".55"/>' +
        '<circle cx="54" cy="162" r="4" stroke="#0e7490" stroke-width="1.1"/>' +
        '<ellipse cx="60" cy="130" rx="34" ry="3" fill="#94a3b8" opacity=".25"/>' +
        '</svg>';
    },
    discus: function () {
      return svgOpen +
        '<defs><linearGradient id="dc1" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#f8fafc"/><stop offset=".7" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs>' +
        '<path d="M60 150v50" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4"/>' +
        '<path d="M60 96V58" stroke="#475569" stroke-width="2"/>' +
        '<path d="M60 70h16M60 70l-14-6" stroke="#94a3b8" stroke-width=".9"/>' +
        '<path d="M68 58h10l-2 12H68z" fill="#e2e8f0" stroke="#94a3b8" stroke-width=".7"/>' +
        '<rect x="56" y="44" width="8" height="14" rx="2" fill="#0e7490"/>' +
        '<circle cx="60" cy="38" r="2.2" fill="#22d3ee"/>' +
        '<path d="M30 128c0-22 13-34 30-34s30 12 30 34c0 16-13 24-30 24s-30-8-30-24z" fill="url(#dc1)" stroke="#64748b" stroke-width="1.2"/>' +
        '<ellipse cx="60" cy="128" rx="30" ry="9" fill="#f8fafc" opacity=".5"/>' +
        '<path d="M31 126h58" stroke="#94a3b8" stroke-width="1"/>' +
        '<rect x="52" y="118" width="16" height="5" rx="1" fill="#f43f5e"/>' +
        '<circle cx="38" cy="138" r="3" stroke="#475569" stroke-width=".9"/>' +
        '<circle cx="82" cy="138" r="3" stroke="#475569" stroke-width=".9"/>' +
        '<ellipse cx="60" cy="152" rx="20" ry="3" fill="#334155" opacity=".28"/>' +
        '</svg>';
    },
    lander: function () {
      return svgOpen +
        '<path d="M26 186l14-74h40l14 74" stroke="#475569" stroke-width="2"/>' +
        '<path d="M40 112l20 30 20-30" stroke="#64748b" stroke-width="1.4"/>' +
        '<path d="M26 186h20M74 186h20" stroke="#334155" stroke-width="3"/>' +
        '<rect x="46" y="94" width="28" height="38" rx="4" fill="#e2e8f0" stroke="#64748b" stroke-width="1.1"/>' +
        '<rect x="46" y="104" width="28" height="5" fill="#0e7490"/>' +
        '<circle cx="60" cy="122" r="5" stroke="#0e7490" stroke-width="1.1"/>' +
        '<circle cx="38" cy="104" r="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.1"/>' +
        '<circle cx="82" cy="104" r="10" fill="#f8fafc" stroke="#64748b" stroke-width="1.1"/>' +
        '<path d="M38 96v8M82 96v8" stroke="#cbd5e1" stroke-width=".9"/>' +
        '<path d="M60 60v34" stroke="#475569" stroke-width="1.6"/>' +
        '<rect x="52" y="52" width="16" height="9" rx="2" fill="#f1f5f9" stroke="#64748b" stroke-width=".9"/>' +
        '<path d="M60 52V42" stroke="#22d3ee" stroke-width="1.3"/><circle cx="60" cy="40" r="2" fill="#22d3ee"/>' +
        '<path d="M46 132l6 10M74 132l-6 10" stroke="#94a3b8" stroke-width=".9"/>' +
        '<path d="M20 186h80" stroke="#0b1d2a" stroke-width="1" opacity=".2"/>' +
        '</svg>';
    },
    adcp: function () {
      return svgOpen +
        '<path d="M60 124L26 184h14l20-42M60 124l34 60H80l-20-42" stroke="#475569" stroke-width="2"/>' +
        '<path d="M40 142h40M33 162h54" stroke="#64748b" stroke-width="1.2"/>' +
        '<path d="M40 184h40" stroke="#334155" stroke-width="3"/>' +
        '<rect x="48" y="104" width="24" height="22" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width="1.1"/>' +
        '<rect x="48" y="112" width="24" height="4" fill="#f43f5e"/>' +
        '<circle cx="60" cy="103" r="7" fill="#f1f5f9" stroke="#475569" stroke-width="1.1"/>' +
        '<path d="M60 96l-24-30M60 96l24-30M60 96v-38" stroke="#0e7490" stroke-width="1" stroke-dasharray="3 4" opacity=".8"/>' +
        '<circle cx="60" cy="94" r="2.4" fill="#22d3ee"/>' +
        '<path d="M30 178h60" stroke="#0b1d2a" stroke-width="1" opacity=".18"/>' +
        '</svg>';
    },
    profiler: function () {
      return svgOpen +
        '<defs><linearGradient id="pf1" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0" stop-color="#64748b"/><stop offset=".4" stop-color="#f8fafc"/><stop offset="1" stop-color="#94a3b8"/></linearGradient></defs>' +
        '<path d="M60 34v18" stroke="#22d3ee" stroke-width="1.2"/><circle cx="60" cy="31" r="2" fill="#22d3ee"/>' +
        '<rect x="52" y="46" width="16" height="10" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width=".9"/>' +
        '<path d="M47 64c0-8 5.8-12 13-12s13 4 13 12v76c0 9-5.8 16-13 16s-13-7-13-16z" fill="url(#pf1)" stroke="#64748b" stroke-width="1.2"/>' +
        '<path d="M47 78h26M47 118h26" stroke="#cbd5e1" stroke-width=".9"/>' +
        '<rect x="47" y="86" width="26" height="5" fill="#0e7490"/>' +
        '<rect x="47" y="104" width="26" height="5" fill="#f43f5e"/>' +
        '<path d="M47 140l-8 10M73 140l8 10" stroke="#64748b" stroke-width="1.2"/>' +
        '<path d="M52 74l-6-8M68 74l6-8" stroke="#94a3b8" stroke-width=".9"/>' +
        '<path d="M60 152v24" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 5" opacity=".7"/>' +
        '<circle cx="60" cy="178" r="2" stroke="#0e7490" stroke-width="1"/>' +
        '</svg>';
    },
    drifter: function () {
      return svgOpen +
        '<circle cx="60" cy="70" r="20" fill="#f8fafc" stroke="#475569" stroke-width="1.2"/>' +
        '<path d="M40 70c8 4 32 4 40 0" stroke="#cbd5e1" stroke-width="1"/>' +
        '<path d="M60 50V34" stroke="#475569" stroke-width="1.6"/><circle cx="60" cy="31" r="2" fill="#22d3ee"/>' +
        '<rect x="46" y="64" width="12" height="4" rx="1" fill="#f43f5e"/>' +
        '<path d="M60 90v22" stroke="#64748b" stroke-width="1.2"/>' +
        '<path d="M50 112l20 22M70 112l-20 22" stroke="#64748b" stroke-width="1.2"/>' +
        '<path d="M44 134h32" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<path d="M44 142h32" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<path d="M50 134v8M60 134v8M70 134v8" stroke="#94a3b8" stroke-width=".8"/>' +
        '<path d="M42 98l8 2M78 98l-8 2" stroke="#cbd5e1" stroke-width=".8"/>' +
        '<ellipse cx="60" cy="80" rx="16" ry="4" fill="#94a3b8" opacity=".2"/>' +
        '</svg>';
    },
    waverider: function () {
      return svgOpen +
        '<path d="M24 132h72l-6 22H30z" fill="#cbd5e1" stroke="#475569" stroke-width="1.2"/>' +
        '<ellipse cx="60" cy="132" rx="36" ry="9" fill="#f8fafc" stroke="#475569" stroke-width="1.2"/>' +
        '<rect x="42" y="120" width="36" height="8" rx="3" fill="#e2e8f0" stroke="#64748b" stroke-width=".9"/>' +
        '<rect x="49" y="122.5" width="22" height="3" fill="#0e7490"/>' +
        '<path d="M60 116V96M44 116l-10-14M76 116l10-14" stroke="#475569" stroke-width="1.6"/>' +
        '<circle cx="60" cy="93" r="4" fill="#f1f5f9" stroke="#475569" stroke-width="1"/>' +
        '<path d="M34 102l-3-8M86 102l3-8" stroke="#22d3ee" stroke-width="1.2"/>' +
        '<circle cx="34" cy="102" r="2" fill="#22d3ee"/><circle cx="86" cy="102" r="2" fill="#22d3ee"/>' +
        '<path d="M24 132c0 6 4 10 10 12M96 132c0 6-4 10-10 12" stroke="#94a3b8" stroke-width=".9"/>' +
        '<path d="M36 154c6 3 18 4 24 4s18-1 24-4" stroke="#64748b" stroke-width="1" stroke-dasharray="2 3"/>' +
        '</svg>';
    },
    navmark: function () {
      return svgOpen +
        '<path d="M60 148v52" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4"/>' +
        '<path d="M38 148h44l-9-38H47z" fill="#f8fafc" stroke="#475569" stroke-width="1.2"/>' +
        '<path d="M47 110h26l-5-26H52z" fill="#e2e8f0" stroke="#475569" stroke-width="1.1"/>' +
        '<path d="M40 136h40" stroke="#f43f5e" stroke-width="5"/>' +
        '<path d="M60 84V52" stroke="#475569" stroke-width="1.4"/>' +
        '<path d="M50 58h20M52 64h16M54 70h12" stroke="#64748b" stroke-width="1"/>' +
        '<path d="M46 46l14-10 14 10-14 4z" fill="#f1f5f9" stroke="#475569" stroke-width="1"/>' +
        '<path d="M60 36V24" stroke="#22d3ee" stroke-width="1.2"/><circle cx="60" cy="21" r="2" fill="#22d3ee"/>' +
        '<ellipse cx="60" cy="148" rx="24" ry="4" fill="#334155" opacity=".3"/>' +
        '</svg>';
    },
    sphere: function () {
      return svgOpen +
        '<defs><radialGradient id="sph1" cx=".35" cy=".3" r=".8">' +
        '<stop offset="0" stop-color="#f8fafc"/><stop offset=".65" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></radialGradient></defs>' +
        '<circle cx="60" cy="104" r="38" fill="url(#sph1)" stroke="#475569" stroke-width="1.2"/>' +
        '<path d="M22 104h76" stroke="#f43f5e" stroke-width="8" opacity=".92"/>' +
        '<path d="M22 104h76" stroke="#0b1d2a" stroke-width=".8" opacity=".25"/>' +
        '<path d="M60 66V46" stroke="#475569" stroke-width="1.8"/>' +
        '<rect x="52" y="38" width="16" height="9" rx="2" fill="#e2e8f0" stroke="#64748b" stroke-width=".8"/>' +
        '<circle cx="60" cy="34" r="2" fill="#22d3ee"/>' +
        '<path d="M60 142v18" stroke="#475569" stroke-width="2.2"/>' +
        '<circle cx="60" cy="164" r="6" stroke="#64748b" stroke-width="2"/>' +
        '<path d="M60 170v30" stroke="#64748b" stroke-width="1" stroke-dasharray="3 4"/>' +
        '<ellipse cx="60" cy="142" rx="26" ry="4" fill="#334155" opacity=".28"/>' +
        '</svg>';
    },
    trap: function () {
      return svgOpen +
        '<path d="M32 178V96M88 178V96" stroke="#475569" stroke-width="2"/>' +
        '<path d="M32 178h56" stroke="#334155" stroke-width="3"/>' +
        '<path d="M36 96h48l-10 16H46z" fill="#e2e8f0" stroke="#475569" stroke-width="1.1"/>' +
        '<path d="M44 112h32l-8 14H52z" fill="#f1f5f9" stroke="#475569" stroke-width="1.1"/>' +
        '<path d="M52 126h16l-4 10h-8z" fill="#cbd5e1" stroke="#475569" stroke-width="1"/>' +
        '<path d="M56 136v22M64 136v22" stroke="#94a3b8" stroke-width="1.1"/>' +
        '<rect x="52" y="158" width="16" height="10" rx="2" fill="#f8fafc" stroke="#475569" stroke-width="1"/>' +
        '<path d="M60 96V78" stroke="#475569" stroke-width="1.4"/>' +
        '<path d="M50 80h20l-4-16H54z" fill="#f1f5f9" stroke="#475569" stroke-width="1.1"/>' +
        '<path d="M56 64V52" stroke="#22d3ee" stroke-width="1.2"/><circle cx="56" cy="49" r="2" fill="#22d3ee"/>' +
        '<path d="M46 82h28" stroke="#f43f5e" stroke-width="3"/>' +
        '<path d="M28 178h64" stroke="#0b1d2a" stroke-width="1" opacity=".18"/>' +
        '</svg>';
    },
    ctd: function () {
      return svgOpen +
        '<rect x="30" y="66" width="60" height="108" rx="6" stroke="#475569" stroke-width="2"/>' +
        '<path d="M30 100h60M30 140h60" stroke="#64748b" stroke-width="1.2"/>' +
        '<path d="M42 66V54h36v12" stroke="#64748b" stroke-width="1.4"/>' +
        '<rect x="50" y="86" width="20" height="44" rx="9" fill="#e2e8f0" stroke="#475569" stroke-width="1.1"/>' +
        '<path d="M50 98h20M50 110h20M50 122h20" stroke="#94a3b8" stroke-width=".9"/>' +
        '<rect x="54" y="92" width="12" height="4" fill="#0e7490"/>' +
        '<circle cx="40" cy="82" r="6" stroke="#64748b" stroke-width="1"/>' +
        '<circle cx="80" cy="82" r="6" stroke="#64748b" stroke-width="1"/>' +
        '<circle cx="40" cy="152" r="6" stroke="#64748b" stroke-width="1"/>' +
        '<circle cx="80" cy="152" r="6" stroke="#64748b" stroke-width="1"/>' +
        '<path d="M60 54V38" stroke="#475569" stroke-width="1.6"/>' +
        '<path d="M52 38h16v6H52z" fill="#f1f5f9" stroke="#64748b" stroke-width=".8"/>' +
        '<circle cx="60" cy="34" r="2" fill="#22d3ee"/>' +
        '<path d="M38 168h44" stroke="#cbd5e1" stroke-width="2"/>' +
        '<path d="M42 168c0 8 4 12 8 12M78 168c0 8-4 12-8 12" stroke="#94a3b8" stroke-width="1.4"/>' +
        '<path d="M46 96l-8-6M74 130l8 6" stroke="#f43f5e" stroke-width="1.6"/>' +
        '</svg>';
    },
    release: function () {
      return svgOpen +
        '<path d="M24 96h72l10 12-10 12H24L14 108z" fill="#e2e8f0" stroke="#475569" stroke-width="1.2"/>' +
        '<path d="M24 96v24M96 96v24" stroke="#94a3b8" stroke-width="1"/>' +
        '<path d="M34 104h16M34 112h10" stroke="#0e7490" stroke-width="3"/>' +
        '<path d="M66 100h20v16H66z" fill="#f1f5f9" stroke="#64748b" stroke-width=".9"/>' +
        '<circle cx="76" cy="108" r="4" fill="#f43f5e" opacity=".85"/>' +
        '<path d="M98 108h8" stroke="#475569" stroke-width="2"/>' +
        '<circle cx="112" cy="108" r="7" stroke="#64748b" stroke-width="2.2"/>' +
        '<path d="M14 108h-6" stroke="#475569" stroke-width="2"/>' +
        '<path d="M20 130h68l-6 14H26z" fill="#cbd5e1" stroke="#64748b" stroke-width="1"/>' +
        '<path d="M62 144v22M58 166h8l-4 12" stroke="#64748b" stroke-width="1.2"/>' +
        '<path d="M42 144v14M78 144v14" stroke="#94a3b8" stroke-width="1.2"/>' +
        '<path d="M24 120h70" stroke="#0b1d2a" stroke-width=".7" opacity=".2"/>' +
        '</svg>';
    },
    slocum: function () {
      return svgOpen +
        '<defs><linearGradient id="sl1" x1="0" y1="0" x2="0" y2="1">' +
        '<stop offset="0" stop-color="#f8fafc"/><stop offset=".6" stop-color="#cbd5e1"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs>' +
        '<path d="M14 112c0-12 10-20 24-20h48c14 0 20 8 20 20s-6 20-20 20H38c-14 0-24-8-24-20z" fill="url(#sl1)" stroke="#475569" stroke-width="1.2"/>' +
        '<path d="M14 112l-6-4v8z" fill="#475569"/>' +
        '<path d="M88 94l14-8v52l-14-8" fill="#cbd5e1" stroke="#475569" stroke-width="1.1"/>' +
        '<path d="M60 112l-8-26h10l8 26" fill="#e2e8f0" stroke="#475569" stroke-width="1"/>' +
        '<path d="M52 86h30" stroke="#475569" stroke-width="1.2"/>' +
        '<path d="M40 106h22" stroke="#f43f5e" stroke-width="4"/>' +
        '<circle cx="30" cy="112" r="4" stroke="#0e7490" stroke-width="1.2"/>' +
        '<path d="M100 92V74" stroke="#22d3ee" stroke-width="1.2"/><circle cx="100" cy="71" r="2" fill="#22d3ee"/>' +
        '<path d="M22 132c10 4 24 6 38 6s28-2 38-6" stroke="#94a3b8" stroke-width="1" stroke-dasharray="2 3"/>' +
        '</svg>';
    },
    retired: function () {
      return svgOpen +
        '<defs><linearGradient id="rt1" x1="0" y1="0" x2="1" y2="0">' +
        '<stop offset="0" stop-color="#94a3b8"/><stop offset=".5" stop-color="#e2e8f0"/><stop offset="1" stop-color="#64748b"/></linearGradient></defs>' +
        '<g transform="rotate(-7 60 120)">' +
        '<path d="M60 72v88" stroke="#64748b" stroke-width="2.2"/>' +
        '<path d="M60 92l-12-7M60 92l12-7" stroke="#94a3b8" stroke-width=".9"/>' +
        '<path d="M48 64h24v6H48z" fill="#cbd5e1" stroke="#64748b" stroke-width=".8"/>' +
        '<path d="M52 56h16v8H52z" fill="#94a3b8" stroke="#64748b" stroke-width=".7"/>' +
        '<path d="M47 106c0-7 5.8-11 13-11s13 4 13 11v38c0 10-5.8 17-13 17s-13-7-13-17z" fill="url(#rt1)" stroke="#64748b" stroke-width="1.1"/>' +
        '<path d="M47 120h26M47 140h26" stroke="#94a3b8" stroke-width=".9"/>' +
        '<rect x="47" y="126" width="26" height="5" fill="#f43f5e" opacity=".45"/>' +
        '<path d="M52 112l14 10M64 112l-10 10" stroke="#64748b" stroke-width="1.1"/>' +
        '<path d="M70 116h8v10h-8z" fill="#f1f5f9" stroke="#94a3b8" stroke-width=".7"/>' +
        '<circle cx="52" cy="152" r="1.6" fill="#64748b"/><circle cx="58" cy="159" r="1.2" fill="#64748b"/>' +
        '<circle cx="66" cy="150" r="1.4" fill="#64748b"/><circle cx="62" cy="164" r="1" fill="#64748b"/>' +
        '<path d="M60 170v18" stroke="#64748b" stroke-width="1" stroke-dasharray="2 4"/>' +
        '</g>' +
        '<path d="M72 188l10 4M78 182l8 8" stroke="#94a3b8" stroke-width="1"/>' +
        '</svg>';
    }
  };

  var FLEET = [
    { id: 'HM-07', name: 'Spar 07', kind: 'Spar buoy', cls: 'moored', art: 'spar', depth: 42, battery: 84, status: 'Active', deployed: '12 Mar 2024', payloads: ['Air temp', 'Barometer', 'Wind 10 m', 'SST', 'Iridium SBD'], note: 'Holds station in the tide off Owls Head. The mast has been replaced twice after icing; the third design sheds it.', series: [96, 94, 93, 91, 90, 88, 87, 86, 85, 84] },
    { id: 'HM-12', name: 'Torus 12', kind: 'Torus buoy', cls: 'surface', art: 'torus', depth: 0, battery: 71, status: 'Active', deployed: '04 Jun 2023', payloads: ['Wave height', 'Period', 'SST', 'Salinity 0.5 m', 'Iridium SBD'], note: 'Outer-bay wave platform. Rides the swell rather than resisting it, which is why the antenna survives February.', series: [88, 86, 84, 83, 80, 78, 76, 74, 72, 71] },
    { id: 'HM-31', name: 'Glider 31', kind: 'Wave glider', cls: 'glider', art: 'glider', depth: 1, battery: 92, status: 'Active', deployed: '18 Apr 2025', payloads: ['CTD', 'ADCP 1 MHz', 'Fluorometer', 'AIS receiver'], note: 'Forty kilometres offshore on a looping line. Covers about 3,900 km a season on solar and wave energy alone.', series: [100, 99, 98, 96, 96, 95, 94, 93, 92, 92] },
    { id: 'HM-44', name: 'Discus 44', kind: 'Discus buoy', cls: 'surface', art: 'discus', depth: 0, battery: 63, status: 'Active', deployed: '22 Sep 2022', payloads: ['Wave spectra', 'SST', 'Air temp', 'GPS buoy'], note: 'Muscongus Sound. Its wave spectra are the reference set the rest of the fleet is checked against.', series: [84, 81, 79, 77, 74, 72, 69, 67, 65, 63] },
    { id: 'HM-51', name: 'Lander 51', kind: 'Seabed lander', cls: 'seabed', art: 'lander', depth: 118, battery: 240, status: 'Active', deployed: '09 Nov 2024', payloads: ['Oxygen optode', 'Turbidity', 'Sediment trap', 'Acoustic release'], note: 'Sits on the shelf floor looking up. A year of bottom oxygen with one service visit is a good trade.', series: [100, 100, 99, 98, 97, 96, 95, 95, 94, 93] },
    { id: 'HM-58', name: 'ADCP 58', kind: 'ADCP frame', cls: 'seabed', art: 'adcp', depth: 96, battery: 180, status: 'Active', deployed: '27 Feb 2025', payloads: ['ADCP 600 kHz', 'Pressure', 'Conductivity', 'Tilt'], note: 'Counts the tide in one-second slices from the bottom up. The frame is deliberately low so trawlers pass over it.', series: [100, 99, 98, 97, 96, 96, 95, 95, 94, 94] },
    { id: 'HM-63', name: 'Profiler 63', kind: 'Profiling float', cls: 'seabed', art: 'profiler', depth: 210, battery: 320, status: 'Active', deployed: '15 Jan 2025', payloads: ['CTD', 'Dissolved oxygen', 'Chlorophyll', 'Argos'], note: 'Rises and falls through the column on a ten-day cycle, parking at depth between profiles to save power.', series: [100, 100, 100, 99, 99, 98, 98, 98, 97, 97] },
    { id: 'HM-66', name: 'Drifter 66', kind: 'Surface drifter', cls: 'surface', art: 'drifter', depth: 0, battery: 48, status: 'Active', deployed: '03 Aug 2026', payloads: ['GPS', 'SST', 'Drogue 1 m'], note: 'Expendable. Released in the spring freshet to see where the river plume actually goes, not where the model says.', series: [100, 96, 92, 87, 81, 75, 69, 62, 55, 48] },
    { id: 'HM-70', name: 'Waverider 70', kind: 'Directional waverider', cls: 'surface', art: 'waverider', depth: 0, battery: 57, status: 'Active', deployed: '11 Oct 2024', payloads: ['Wave direction', 'Wave height', 'Surface temp'], note: 'Small, cheap and hard to see. Three of these cover the channel entrance for the price of one discus.', series: [80, 78, 76, 73, 70, 67, 64, 61, 59, 57] },
    { id: 'HM-74', name: 'Mark 74', kind: 'Navigation mark', cls: 'moored', art: 'navmark', depth: 18, battery: 410, status: 'Active', deployed: '06 May 2021', payloads: ['Tide staff', 'Radar reflector', 'Solar beacon'], note: 'Charted as a port-hand mark. Doubles as a tide staff with a camera at the yacht club, which is how we catch gauge drift.', series: [100, 100, 100, 100, 99, 99, 99, 99, 98, 98] },
    { id: 'HM-77', name: 'Sphere 77', kind: 'Moored sphere', cls: 'moored', art: 'sphere', depth: 62, battery: 96, status: 'Active', deployed: '19 Jul 2023', payloads: ['SST', 'Salinity', 'Current 2 m', 'Iridium SBD'], note: 'The oldest hull still in the water. Three refits, one new bridle, same serial number in every dataset since 2023.', series: [100, 99, 99, 98, 98, 98, 97, 97, 96, 96] },
    { id: 'HM-80', name: 'Trap 80', kind: 'Sediment trap', cls: 'seabed', art: 'trap', depth: 148, battery: 365, status: 'Active', deployed: '30 Sep 2024', payloads: ['Sediment trap', 'Sequencer', 'Pressure'], note: 'Sixteen cups on a carousel, one sample a fortnight. The cups come up full of silt and a story about the winter.', series: [100, 100, 100, 100, 100, 99, 99, 99, 99, 99] },
    { id: 'HM-83', name: 'CTD 83', kind: 'CTD cage', cls: 'seabed', art: 'ctd', depth: 74, battery: 150, status: 'Active', deployed: '08 Dec 2025', payloads: ['CTD 12-bottle', 'Oxygen', 'Transmissometer'], note: 'A rosette in a cage, lowered on a line once a month and left to log the rest of the time. Simple on purpose.', series: [100, 99, 98, 98, 97, 96, 95, 94, 94, 93] },
    { id: 'HM-86', name: 'Release 86', kind: 'Acoustic release', cls: 'seabed', art: 'release', depth: 236, battery: 540, status: 'Active', deployed: '14 Feb 2022', payloads: ['Acoustic release', 'Tilt', 'Pressure'], note: 'The least glamorous instrument we own and the one that decides whether a deep mooring ever comes home.', series: [100, 100, 100, 100, 100, 100, 100, 100, 100, 100] },
    { id: 'HM-88', name: 'Slocum 88', kind: 'Slocum glider', cls: 'glider', art: 'slocum', depth: 2, battery: 76, status: 'Active', deployed: '21 May 2026', payloads: ['CTD', 'Oxygen', 'Chlorophyll', 'Iridium'], note: 'Flies a sawtooth between the surface and 180 m. Hard to steer in a spring tide, which the pilots enjoy more than the scientists.', series: [98, 96, 94, 92, 90, 87, 84, 81, 78, 76] },
    { id: 'HM-02', name: 'Spar 02', kind: 'Spar buoy', cls: 'retired', art: 'retired', depth: 38, battery: 0, status: 'Retired', deployed: '04 Jun 2017', payloads: ['Air temp', 'Barometer', 'SST'], note: 'Pulled from the bay in 2024 after seven winters. The hull is in the shed as a training frame; the data is still online.', series: [40, 36, 31, 27, 22, 17, 12, 8, 3, 0] }
  ];

  var state = { cls: 'all', depth: 400, battery: 0, page: 1, perPage: 8 };
  var grid = document.getElementById('fleetGrid');
  var countEl = document.getElementById('fleetCount');
  var pagerEl = document.getElementById('pagerPages');
  var infoEl = document.getElementById('pagerInfo');
  var skeletonTimer = null;
  var lastFocus = null;

  var VALVE = { all: 'All platforms', surface: 'Surface', moored: 'Moored', seabed: 'Seabed', glider: 'Gliders', retired: 'Retired' };

  function filtered() {
    return FLEET.filter(function (b) {
      if (state.cls !== 'all' && b.cls !== state.cls) return false;
      if (b.depth > state.depth) return false;
      if (b.battery < state.battery) return false;
      return true;
    });
  }

  function cardHTML(b) {
    return '<button class="buoy-card" type="button" data-id="' + b.id + '" aria-label="' + b.name + ', ' + b.kind + '. Open specification sheet">' +
      '<span class="buoy-open">Open spec →</span>' +
      '<span class="buoy-art">' + ART[b.art]() + '</span>' +
      '<span class="buoy-status ' + (b.status === 'Retired' ? 'retired' : '') + '"><i></i>' + b.status + '</span>' +
      '<span class="buoy-name">' + b.name + '</span>' +
      '<span class="buoy-kind">' + b.kind + ' · ' + b.id + '</span>' +
      '<span class="buoy-metrics">' +
      '<span data-k="Depth">' + (b.depth === 0 ? 'Surface' : b.depth + ' m') + '</span>' +
      '<span data-k="Battery">' + (b.battery === 0 ? '—' : b.battery + ' d') + '</span>' +
      '</span></button>';
  }

  function skeletonHTML() {
    var out = '';
    for (var i = 0; i < state.perPage; i++) {
      out += '<div class="buoy-card sk" aria-hidden="true"><span class="sk-art"></span><span class="sk-line w40"></span><span class="sk-line w60"></span><span class="sk-metric"></span></div>';
    }
    return out;
  }

  function render() {
    var list = filtered();
    var pages = Math.max(1, Math.ceil(list.length / state.perPage));
    if (state.page > pages) state.page = pages;
    var start = (state.page - 1) * state.perPage;
    var slice = list.slice(start, start + state.perPage);

    if (countEl) countEl.textContent = String(list.length).padStart(2, '0');

    if (!list.length) {
      grid.innerHTML = '<div class="empty">' +
        '<svg viewBox="0 0 120 120" fill="none" aria-hidden="true">' +
        '<circle cx="60" cy="60" r="34" stroke="rgba(11,29,42,.2)" stroke-dasharray="3 5"/>' +
        '<path d="M60 26v18" stroke="rgba(11,29,42,.3)" stroke-width="1.4"/>' +
        '<path d="M46 60c0-8 6-14 14-14s14 6 14 14-6 18-14 26c-8-8-14-18-14-26z" stroke="rgba(11,29,42,.35)" stroke-width="1.4"/>' +
        '<circle cx="60" cy="59" r="4" fill="#F43F5E"/>' +
        '<path d="M23 96h74" stroke="rgba(11,29,42,.16)"/>' +
        '</svg>' +
        '<h3>No platform matches those numbers.</h3>' +
        '<p>Depth and battery limits are strict: a 240-day lander will not appear under 90 days of endurance. Widen the range or clear the type filter.</p>' +
        '<button class="btn btn-sm btn-coral" type="button" id="emptyReset">Reset the filters</button>' +
        '</div>';
      var er = document.getElementById('emptyReset');
      if (er) er.addEventListener('click', resetFilters);
      if (pagerEl) pagerEl.innerHTML = '';
      if (infoEl) infoEl.innerHTML = 'Showing <b>0</b> of <b>' + FLEET.length + '</b>';
      return;
    }

    grid.innerHTML = slice.map(cardHTML).join('');
    grid.querySelectorAll('.buoy-card').forEach(function (card) {
      card.addEventListener('click', function () {
        openSheet(card.dataset.id, card);
      });
    });

    if (infoEl) {
      infoEl.innerHTML = 'Showing <b>' + (start + 1) + '–' + (start + slice.length) + '</b> of <b>' + list.length + '</b> · page ' + state.page + ' of ' + pages;
    }
    if (pagerEl) {
      var html = '<button class="arrow" type="button" data-go="' + (state.page - 1) + '"' + (state.page === 1 ? ' disabled' : '') + ' aria-label="Previous page">←</button>';
      for (var p = 1; p <= pages; p++) {
        html += '<button type="button" data-go="' + p + '"' + (p === state.page ? ' aria-current="page"' : '') + ' aria-label="Page ' + p + '">' + p + '</button>';
      }
      html += '<button class="arrow" type="button" data-go="' + (state.page + 1) + '"' + (state.page === pages ? ' disabled' : '') + ' aria-label="Next page">→</button>';
      pagerEl.innerHTML = html;
      pagerEl.querySelectorAll('button[data-go]').forEach(function (b) {
        b.addEventListener('click', function () {
          var target = Number(b.dataset.go);
          if (target < 1 || target > pages || target === state.page) return;
          state.page = target;
          showSkeleton();
        });
      });
    }
  }

  function showSkeleton() {
    grid.innerHTML = skeletonHTML();
    if (pagerEl) pagerEl.querySelectorAll('button').forEach(function (b) { b.disabled = true; });
    clearTimeout(skeletonTimer);
    skeletonTimer = setTimeout(render, 420);
  }

  function resetFilters() {
    state.cls = 'all'; state.depth = 400; state.battery = 0; state.page = 1;
    document.querySelectorAll('[data-cls]').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.dataset.cls === 'all'));
    });
    var d = document.getElementById('depthRange'), bt = document.getElementById('batteryRange');
    if (d) { d.value = '400'; updateRangeLabel(d); }
    if (bt) { bt.value = '0'; updateRangeLabel(bt); }
    showSkeleton();
  }

  function updateRangeLabel(input) {
    var out = document.querySelector('[data-out="' + input.id + '"]');
    if (!out) return;
    if (input.id === 'depthRange') out.textContent = Number(input.value) >= 400 ? '400 m' : Number(input.value) + ' m';
    else out.textContent = Number(input.value) === 0 ? 'Any' : Number(input.value) + ' d';
  }

  /* chips */
  document.querySelectorAll('[data-cls]').forEach(function (btn) {
    btn.addEventListener('click', function () {
      state.cls = btn.dataset.cls;
      state.page = 1;
      document.querySelectorAll('[data-cls]').forEach(function (b) {
        b.setAttribute('aria-pressed', String(b === btn));
      });
      showSkeleton();
    });
  });

  /* range sliders */
  ['depthRange', 'batteryRange'].forEach(function (id) {
    var input = document.getElementById(id);
    if (!input) return;
    updateRangeLabel(input);
    input.addEventListener('input', function () { updateRangeLabel(input); });
    input.addEventListener('change', function () {
      if (id === 'depthRange') state.depth = Number(input.value);
      else state.battery = Number(input.value);
      state.page = 1;
      showSkeleton();
    });
  });

  var resetBtn = document.getElementById('resetFilters');
  if (resetBtn) resetBtn.addEventListener('click', resetFilters);

  /* ---------------- spec sheet ---------------- */
  var backdrop = document.getElementById('sheetBackdrop');
  var sheet = backdrop ? backdrop.querySelector('.sheet') : null;
  var sheetContent = document.getElementById('sheetContent');
  var closeBtn = document.getElementById('sheetClose');

  function spark(series) {
    var w = 520, h = 74, n = series.length;
    var lo = Math.min.apply(null, series), hi = Math.max.apply(null, series);
    var span = hi - lo || 1;
    var pts = series.map(function (v, i) {
      return [(i / (n - 1)) * w, h - 10 - ((v - lo) / span) * (h - 22)];
    });
    var d = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
    var area = d + ' L' + w + ' ' + h + ' L0 ' + h + ' Z';
    return '<svg viewBox="0 0 ' + w + ' ' + h + '" preserveAspectRatio="none" aria-hidden="true">' +
      '<path d="M0 18h520M0 36h520M0 54h520" stroke="rgba(11,29,42,.08)"/>' +
      '<path d="' + area + '" fill="rgba(34,211,238,.14)"/>' +
      '<path d="' + d + '" fill="none" stroke="#0E7490" stroke-width="1.6"/>' +
      '<circle cx="' + pts[n - 1][0].toFixed(1) + '" cy="' + pts[n - 1][1].toFixed(1) + '" r="2.6" fill="#F43F5E"/>' +
      '</svg>';
  }

  function openSheet(id, trigger) {
    var b = FLEET.filter(function (x) { return x.id === id; })[0];
    if (!b || !backdrop) return;
    lastFocus = trigger || document.activeElement;
    sheetContent.innerHTML =
      '<div class="sheet-head">' +
      '<div><span class="mono">' + b.id + ' · ' + b.status + '</span><h3>' + b.name + '</h3></div>' +
      '<button class="sheet-close" type="button" id="sheetClose" aria-label="Close specification sheet">' +
      '<svg viewBox="0 0 13 13" fill="none" aria-hidden="true"><path d="M1 1l11 11M12 1L1 12" stroke="currentColor" stroke-width="1.5"/></svg></button>' +
      '</div>' +
      '<div class="sheet-body">' +
      '<div class="sheet-hero"><div class="art">' + ART[b.art]() + '</div>' +
      '<div class="sheet-facts">' +
      '<div><span>Type</span><b>' + b.kind + '</b></div>' +
      '<div><span>Operating depth</span><b>' + (b.depth === 0 ? 'Surface' : b.depth + ' m') + '</b></div>' +
      '<div><span>Battery endurance</span><b>' + (b.battery === 0 ? 'Decommissioned' : b.battery + ' days') + '</b></div>' +
      '<div><span>First deployed</span><b>' + b.deployed + '</b></div>' +
      '</div></div>' +
      '<div class="sheet-section"><h4>Platform note</h4><p>' + b.note + '</p></div>' +
      '<div class="sheet-section"><h4>Payload</h4><div class="payloads">' + b.payloads.map(function (p) { return '<span>' + p + '</span>'; }).join('') + '</div></div>' +
      '<div class="sheet-section"><h4>Power reserve, last 10 service cycles</h4><div class="sheet-chart">' + spark(b.series) +
      '<div class="trace-foot" style="color:var(--ink-3)"><span>Cycle 01</span><span>Now <b style="color:var(--coral-deep)">' + (b.battery ? b.battery + ' d' : 'retired') + '</b></span></div></div></div>' +
      '<div class="sheet-actions"><a class="btn btn-sm btn-coral" href="deploy.html">Book a service window' +
      '<svg viewBox="0 0 14 10" fill="none" aria-hidden="true"><path d="M1 5h11M8 1l4 4-4 4" stroke="currentColor" stroke-width="1.3"/></svg></a>' +
      '<button class="btn btn-sm btn-ghost" type="button" id="sheetClose2">Close</button>' +
      '<span class="mono">Serviced in Rockland</span></div>' +
      '</div>';

    backdrop.classList.add('is-open');
    backdrop.setAttribute('aria-hidden', 'false');
    document.body.classList.add('is-locked');
    sheet.scrollTop = 0;

    var closer = sheetContent.querySelector('#sheetClose');
    var closer2 = sheetContent.querySelector('#sheetClose2');
    if (closer) closer.addEventListener('click', closeSheet);
    if (closer2) closer2.addEventListener('click', closeSheet);
    setTimeout(function () { if (closer) closer.focus(); }, 80);
  }

  function closeSheet() {
    if (!backdrop) return;
    backdrop.classList.remove('is-open');
    backdrop.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('is-locked');
    if (lastFocus && lastFocus.focus) lastFocus.focus();
  }

  if (backdrop) {
    backdrop.addEventListener('click', function (e) {
      if (e.target === backdrop) closeSheet();
    });
    backdrop.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { e.preventDefault(); closeSheet(); }
      if (e.key === 'Tab' && backdrop.classList.contains('is-open')) {
        var f = sheet.querySelectorAll('a[href], button:not([disabled])');
        if (!f.length) return;
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });
  }

  /* ---------------- boot ---------------- */
  if (grid) {
    grid.innerHTML = skeletonHTML();
    setTimeout(render, 460);
  }
})();
