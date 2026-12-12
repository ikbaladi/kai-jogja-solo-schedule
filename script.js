const ROUTES = {
  jogjaSolo: {
    label: "Yogyakarta → Solo",
    stations: [
      ["Yogyakarta (Tugu)", ["04:55", "06:00", "06:55", "07:54", "08:39", "10:07", "12:14", "13:57", "15:35", "17:15", "17:58", "19:08", "20:33", "22:55"]],
      ["Lempuyangan", ["05:00", "06:05", "07:00", "07:59", "08:44", "10:12", "12:19", "14:02", "15:40", "17:20", "18:06", "19:13", "20:38", "23:00"]],
      ["Maguwo", ["05:07", "06:12", "07:07", "08:06", "08:51", "10:19", "12:26", "14:09", "15:47", "17:27", "18:13", "19:20", "20:46", "23:07"]],
      ["Brambanan", ["05:16", "06:21", "07:16", "08:15", "09:00", "10:28", "12:35", "14:18", "15:56", "17:36", "18:22", "19:29", "20:55", "23:16"]],
      ["Srowot", ["05:22", "06:27", "07:22", "08:21", "09:06", "10:34", "12:41", "14:24", "16:02", "17:42", "18:28", "19:36", "21:01", "23:22"]],
      ["Klaten", ["05:29", "06:34", "07:29", "08:28", "09:13", "10:41", "12:48", "14:31", "16:09", "17:49", "18:35", "19:43", "21:08", "23:29"]],
      ["Ceper", ["05:38", "06:43", "07:38", "08:37", "09:22", "10:50", "12:57", "14:40", "16:18", "17:58", "18:44", "19:52", "21:17", "23:38"]],
      ["Delanggu", ["05:45", "06:50", "07:45", "08:44", "09:29", "10:57", "13:04", "14:47", "16:25", "18:17", "18:51", "19:59", "21:24", "23:45"]],
      ["Gawok", ["05:52", "06:57", "07:51", "08:51", "09:36", "11:04", "13:11", "14:54", "16:32", "18:23", "18:58", "20:06", "21:31", "00:04"]],
      ["Purwosari", ["05:59", "07:04", "07:58", "08:58", "09:43", "11:11", "13:18", "15:01", "16:39", "18:30", "19:05", "20:13", "21:38", "00:11"]],
      ["Solo Balapan", ["06:05", "07:10", "08:04", "09:04", "09:49", "11:18", "13:24", "15:08", "16:46", "18:36", "19:11", "20:19", "21:45", "00:17"]],
      ["Solo Jebres", ["06:11", "07:15", "08:09", "09:10", "09:55", "11:23", "13:29", "15:13", "16:51", "18:42", "19:16", "20:24", "21:50", "00:22"]],
      ["Palur", ["06:17", "07:20", "08:15", "09:16", "10:01", "11:29", "13:35", "15:19", "16:57", "18:47", "19:22", "20:30", "21:56", "00:28"]]
    ]
  },
  soloJogja: {
    label: "Solo → Yogyakarta",
    stations: [
      ["Palur", ["05:10", "06:10", "07:05", "08:25", "10:45", "12:15", "13:45", "15:28", "16:28", "17:10", "18:35", "19:50", "21:10"]],
      ["Solo Jebres", ["05:16", "06:17", "07:11", "08:31", "10:51", "12:21", "13:51", "15:34", "16:34", "17:16", "18:41", "19:56", "21:16"]],
      ["Solo Balapan", ["05:23", "06:25", "07:17", "08:38", "10:57", "12:27", "13:57", "15:40", "16:40", "17:22", "18:48", "20:02", "21:22"]],
      ["Purwosari", ["05:28", "06:30", "07:22", "08:43", "11:02", "12:33", "14:02", "15:45", "16:45", "17:27", "18:53", "20:07", "21:27"]],
      ["Gawok", ["05:36", "06:37", "07:29", "08:50", "11:09", "12:40", "14:09", "15:52", "16:52", "17:34", "19:00", "20:14", "21:34"]],
      ["Delanggu", ["05:42", "06:44", "07:36", "08:57", "11:16", "12:47", "14:15", "15:59", "16:59", "17:41", "19:07", "20:21", "21:41"]],
      ["Ceper", ["05:49", "06:51", "07:43", "09:04", "11:23", "12:55", "14:22", "16:06", "17:06", "17:48", "19:14", "20:28", "21:48"]],
      ["Klaten", ["05:58", "07:00", "07:52", "09:13", "11:32", "13:05", "14:31", "16:15", "17:15", "17:57", "19:23", "20:37", "21:57"]],
      ["Srowot", ["06:05", "07:07", "07:59", "09:32", "11:39", "13:12", "14:38", "16:22", "17:22", "18:04", "19:30", "20:44", "22:04"]],
      ["Brambanan", ["06:11", "07:13", "08:05", "09:39", "11:45", "13:19", "15:00", "16:28", "17:29", "18:11", "19:37", "21:03", "22:10"]],
      ["Maguwo", ["06:20", "07:22", "08:14", "09:47", "11:53", "13:28", "15:10", "16:37", "17:38", "18:19", "19:46", "21:12", "22:28"]],
      ["Lempuyangan", ["06:29", "07:29", "08:22", "09:54", "12:00", "13:38", "15:18", "16:45", "17:45", "18:29", "19:54", "21:20", "22:36"]],
      ["Yogyakarta (Tugu)", ["06:33", "07:33", "08:26", "09:57", "12:04", "13:42", "15:22", "16:49", "17:49", "18:33", "19:58", "21:23", "22:40"]]
    ]
  }
};

let dir = "jogjaSolo";
const originSel = document.getElementById('origin');
const destSel = document.getElementById('dest');

function toMin(t) { let [h, m] = t.split(':').map(Number); return h * 60 + m; }
function fmtDur(mins) {
  if (mins <= 0) mins += 1440;
  const h = Math.floor(mins / 60), m = mins % 60;
  return h > 0 ? `${h} jam ${m > 0 ? m + ' mnt' : ''}`.trim() : `${m} mnt`;
}
function display(t) { return t === "24:00" ? "00.00" : t.replace(':', '.'); }

function populateSelects() {
  const stations = ROUTES[dir].stations;
  originSel.innerHTML = stations.map((s, i) => `<option value="${i}">${s[0]}</option>`).join('');
  originSel.value = 0;
  fillDest();
}
function fillDest() {
  const stations = ROUTES[dir].stations;
  const oi = parseInt(originSel.value);
  const opts = stations.map((s, i) => i).filter(i => i > oi);
  destSel.innerHTML = opts.map(i => `<option value="${i}">${stations[i][0]}</option>`).join('');
  destSel.value = opts.length ? opts[opts.length - 1] : oi + 1;
}

function nowMinutesWIB() {
  const d = new Date();
  return d.getHours() * 60 + d.getMinutes();
}

function render() {
  const stations = ROUTES[dir].stations;
  const oi = parseInt(originSel.value), di = parseInt(destSel.value);
  if (isNaN(di) || di <= oi) { fillDest(); }
  const oIdx = parseInt(originSel.value), dIdx = parseInt(destSel.value);
  const originName = stations[oIdx][0], destName = stations[dIdx][0];
  const depTimes = stations[oIdx][1], arrTimes = stations[dIdx][1];
  const nowMin = nowMinutesWIB();

  const trains = depTimes.map((dep, i) => {
    const arr = arrTimes[i];
    let durMin = toMin(arr === "24:00" ? "24:00" : arr) - toMin(dep);
    if (arr === "24:00") durMin = 1440 - toMin(dep);
    else if (durMin < 0) durMin += 1440;
    return { dep, arr, durMin, depMin: toMin(dep) };
  });

  let nextIdx = trains.findIndex(t => t.depMin >= nowMin);
  const listEl = document.getElementById('trainList');
  const nextEl = document.getElementById('next-card');

  if (trains.length === 0) {
    listEl.innerHTML = `<div class="empty">Tidak ada jadwal untuk rute ini.</div>`;
    nextEl.innerHTML = '';
    return;
  }

  if (nextIdx === -1) {
    nextEl.innerHTML = `
      <div class="eyebrow">Kereta berikutnya</div>
      <div class="empty" style="padding:6px 0;">Sudah tidak ada keberangkatan lagi hari ini dari ${originName}.<br>Kereta pertama besok pukul ${display(trains[0].dep)}.</div>`;
  } else {
    const t = trains[nextIdx];
    nextEl.innerHTML = `
      <div class="eyebrow">Kereta berikutnya · ${originName} → ${destName}</div>
      <div class="row">
        <div>
          <div class="dep-time">${display(t.dep)}</div>
          <div class="meta">berangkat dari ${originName}</div>
        </div>
        <div style="text-align:right">
          <div class="arr">tiba ${display(t.arr)}</div>
          <div class="meta">lama perjalanan ${fmtDur(t.durMin)}</div>
        </div>
      </div>
      <span class="badge${t.depMin - nowMin <= 15 ? ' urgent' : ''}">${t.depMin - nowMin <= 15 ? 'Berangkat sebentar lagi' : 'Terjadwal'}</span>`;
  }

  listEl.innerHTML = trains.map((t, i) => {
    const cls = i < nextIdx ? 'past' : (i === nextIdx ? 'next' : '');
    return `<div class="train-row ${cls}">
      <div class="t-dep">${display(t.dep)}</div>
      <div class="arrow">→</div>
      <div class="t-arr">${display(t.arr)}</div>
      <div class="dur">durasi<strong>${fmtDur(t.durMin)}</strong></div>
    </div>`;
  }).join('');
}

function updateClockNote() {
  const d = new Date();
  const hh = String(d.getHours()).padStart(2, '0'), mm = String(d.getMinutes()).padStart(2, '0');
  document.getElementById('clockNote').textContent = `Jam perangkat Anda saat ini: ${hh}.${mm} — dipakai untuk menandai kereta berikutnya.`;
}

document.querySelectorAll('.tab').forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    dir = tab.dataset.dir;
    populateSelects();
    render();
  });
});
document.getElementById('swap').addEventListener('click', () => {
  const otherTab = dir === "jogjaSolo" ? "soloJogja" : "jogjaSolo";
  document.querySelector(`.tab[data-dir="${otherTab}"]`).click();
});
originSel.addEventListener('change', () => { fillDest(); render(); });
destSel.addEventListener('change', render);

populateSelects();
updateClockNote();
render();
setInterval(() => { updateClockNote(); render(); }, 30000);