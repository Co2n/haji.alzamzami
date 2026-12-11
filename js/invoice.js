// const moment = require("./moment.min.js");
// import { moment } from './moment.min.js';

const url = 'https://script.google.com/macros/s/AKfycbwRy2kbzRXLTAG8ggxOepQvO9c80IIplGydUgLdb03aZeYCTT3BrKasWb16Ws_mY8mC/exec';
const myMusim = document.querySelector('#hijriyah');
const myAbsen = document.querySelector('#absen');
const btn = document.querySelector('#cek');
const btnPrint = document.querySelector('#print');

btnPrint.addEventListener('click', function (event) {
  printInvoice();
});

myMusim.addEventListener('keypress', function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById('cek').click();
  }
});

myAbsen.addEventListener('keypress', function (event) {
  if (event.key === "Enter") {
    event.preventDefault();
    document.getElementById('cek').click();
  }
});

btn.addEventListener('click', (e) => {
  const valMusim = myMusim.value;
  const valAbsen = myAbsen.value;
  const url1 = `${url}?absen=${valAbsen}&musim=${valMusim}`;
  if (valAbsen > 0 && valMusim > 0) {
    displayLoading();
    fetch(url1)
      .then(res => res.json())
      .then(data => {
        outputer(data);
      })
      .catch(err => {
        console.error('Error fetch:', err);
        hideLoading();
        content.innerHTML = '<p class="text-center">Gagal mengambil data. Silakan coba lagi.</p>';
      });
  }
});

// selecting loading div
const results = document.querySelector('.results');
const content = document.querySelector("#textOutput");

// showing loading
function displayLoading() {
  results.innerHTML = `
    <div class="loading-wrapper">
      <div id="loading" class="display"></div>
      <p class="loading-text">Sedang mengambil data...</p>
    </div>
  `;
  content.classList.remove("display");
  content.innerHTML = ''; // bersihkan hasil sebelumnya
}

// hiding loading 
function hideLoading() {
  results.innerHTML = '';
  content.classList.add("display");
}

function outputer(vals) {
  // console.log(vals.data[0]);
  const tanggal = moment().format('DD-MM-YYYY');
  
  if (!vals.data[0]) {
    textOutput.innerHTML =
    `<div class="invoice-foot text-center">
    <p>Kabener atuh.. aing mah.. pusing bapa mah..</p>
    </div>`;
    // } else if (!vals.data[0].keuangan[0]){
      //   textOutput.innerHTML =
      //   `<div class="invoice-btns text-center">
      //     <p>Belum ada riwayat keuangan!<br>
      //     <input type="checkbox" id="tagihan">
      //     <label style="font-size: 0.9em; padding-left: 5px;">Buat tagihan!</label></p>
      //   </div>`;
      // }
    } else {
    const musim = vals.data[0].hijri;
    const porsi = vals.data[0].porsi;
    const invoice = 'A' + vals.data[0].absen + porsi.toString().replace('100', 'Z');
    const namalengkap = vals.data[0].sapa + ' ' + vals.data[0].nama_lengkap;
    const alamat = vals.data[0].alamat;
    const desa_kec = vals.data[0].desa_kec;
    textOutput.innerHTML =
      `<div class="invoice-head-middle">
      <div class="invoice-head-middle-left text-start">
        <p>
          <span class="text-bold">Tanggal</span>: ${tanggal}<br>
          <span class="text-bold">Musim Haji</span>: ${musim}
        </p>
      </div>
      <div></div>
      <div class="invoice-head-middle-right text-end">
        <p>
          <span class="text-bold">Invoice No: </span>${invoice}
        </p>
      </div>
    </div>
    <div class="hr"></div>
    <div class="invoice-head-bottom">
      <div class="invoice-head-bottom-left">
        <ul>
          <li class='text-bold'>Kepada Yth;</li>
          <li>${namalengkap}</li>
          <li>${alamat}</li>
          <li>${desa_kec}</li>
        </ul>
      </div>
      <div class="text-center">
        <!-- <ul>
            <li><img src="img/waqr.svg"></li>
            <li>0813-6996-84997</li>
          </ul> -->
      </div>
      <div class="invoice-head-bottom-right">
        <ul class="text-end">
          <li class='text-bold'>Pembayaran ke;</li>
          <li>Kantor / Bendahara</li>
          <li>a.n. Muna Faridah</li>
          <li>Wa : 085798501702</li>
          <li>No.Rek., Mandiri 1340024423757</li>
        </ul>
      </div>
    </div>
    <div class="overflow-view">
      <div class="invoice-body">
        <table id="tableKeuangan">
          <thead>
            <tr>
              <td style="width: 70%;" class="text-bold" colspan="2">BIAYA</td>
              <td class="text-bold text-end">NILAI</td>
              <td class="text-bold text-end">MASUK</td>
              <td class="text-bold text-end">SELISIH</td>
            </tr>
          </thead>
          <tbody>
          </tbody>
        </table>
        <div class="invoice-body-bottom">
          <div class="invoice-body-info-item border-bottom">
            <div class="info-item-td text-end text-italic">Nilai :</div>
            <div class="info-item-td text-end" id="nilai"></div>
          </div>
          <div class="invoice-body-info-item border-bottom">
            <div class="info-item-td text-end text-italic">Masuk :</div>
            <div class="info-item-td text-end text-italic" id="masuk"></div>
          </div>
          <div class="invoice-body-info-item border-bottom">
            <div class="info-item-td text-end text-bold">Selisih :</div>
            <div class="info-item-td text-end text-bold" id="selisih"></div>
          </div>
          <div class="invoice-body-info-item-terbilang border-bottom">
            <div class="info-item-td text-end text-italic" id="terbilang"></div>
          </div>
        </div>
      </div>
    </div>`;
  }
  if (vals.data[0]) {
    buatTagihan(vals.data[0].ref);
  }
  hideLoading();
}

function buatTagihan(ref) {
  // console.log(ref);
  // const uniqueBiaya = [new Set(keuangan.map(item => item.biaya))];
  // console.log(uniqueBiaya)

  // Object.entries(keuangan).forEach(([key, value]) => {}
  var tableBody = document.getElementById('tableKeuangan').getElementsByTagName('tbody')[0];

  ref.forEach(function (item) {
    if (item) {
      var newRow = tableBody.insertRow();
      newRow.setAttribute('class', item.penerimaan.toLowerCase() + ' Sub')

      var newKategori = newRow.insertCell(0);
      newKategori.setAttribute('class', 'text-bold');
      newKategori.setAttribute('colspan', '2');

      var newCheckBox = document.createElement('input');
      newCheckBox.setAttribute('type', 'checkbox');
      newCheckBox.setAttribute('class', 'hilang');
      var jmlPenerimaan = item.listpenerimaan.length + 1;
      var sumPenerimaan = item.listpenerimaan.reduce((sum, item) => sum + item.nilai, 0);
      newCheckBox.setAttribute('onclick', `setValueNol('` + item.penerimaan.toLowerCase() + `',` + jmlPenerimaan + `,` + item.nilai + `,` + sumPenerimaan + `)`);
      newCheckBox.setAttribute('id', item.penerimaan.toLowerCase());
      newCheckBox.checked = 'checked';

      newKategori.appendChild(newCheckBox);
      newKategori.appendChild(document.createTextNode(' ' + toTitleCase(item.penerimaan)));

      var newNilai = newRow.insertCell(1);
      newNilai.setAttribute('class', 'text-end nilai');
      newNilai.textContent = item.nilai.toLocaleString('de-DE');

      var newMasuk = newRow.insertCell(2);
      newMasuk.setAttribute('class', 'text-end text-italic masuk');
      newMasuk.textContent = sumPenerimaan.toLocaleString('de-DE');;

      var newBalance = newRow.insertCell(3);
      newBalance.setAttribute('class', 'text-end selisih');
      newBalance.textContent = (item.nilai - sumPenerimaan).toLocaleString('de-DE');

      var hitung = 0;
      Object.entries(item.listpenerimaan).forEach(([key, val]) => {
        hitung += 1;
        var newRowSub = tableBody.insertRow();
        newRowSub.setAttribute('class', item.penerimaan.toLowerCase())

        var newTab = newRowSub.insertCell(0);
        newTab.setAttribute('class', 'text-end text-italic')
        newTab.setAttribute('style', 'width: 5%;')
        // newTab.textContent = hitung + '.';

        var newDate = newRowSub.insertCell(1);
        newDate.setAttribute('class', 'text-italic')
        newDate.setAttribute('style', 'width: 65%')
        newDate.textContent = moment(val.date).format('DD-MM-YYYY') + ' ' + val.keterangan;

        var nilaiNull = newRowSub.insertCell(2);
        nilaiNull.textContent = '';

        var masuk = newRowSub.insertCell(3);
        masuk.setAttribute('class', 'text-end text-italic')
        masuk.textContent = (val.nilai).toLocaleString('de-DE');

        var sisa = newRowSub.insertCell(4);
        sisa.textContent = '';
      });
    }
  });
  sumTable();
}

function setValueNol(att, int, nilai, masuk) {
  var setTr = document.getElementById('tableKeuangan').getElementsByTagName('tbody')[0];
  var setCekBok = document.getElementById(att);
  switch (setCekBok.checked) {
    case true:
      for (let i = 0; i < int; i++) {
        if (int == 1) {
          setTr.getElementsByClassName(att)[i].removeAttribute('id', 'hilang');
        }
        if (i == 0) {
          setTr.getElementsByClassName(att)[i].getElementsByTagName('td')[1].innerHTML = nilai.toLocaleString('de-DE');
          setTr.getElementsByClassName(att)[i].getElementsByTagName('td')[3].innerHTML = (nilai - masuk).toLocaleString('de-DE');
        }
      }
      break;
    case false:
      for (let i = 0; i < int; i++) {
        if (int == 1) {
          setTr.getElementsByClassName(att)[i].setAttribute('id', 'hilang');
        }
        if (i == 0) {
          setTr.getElementsByClassName(att)[i].getElementsByTagName('td')[1].innerHTML = 0;
          setTr.getElementsByClassName(att)[i].getElementsByTagName('td')[3].innerHTML = (0 - masuk).toLocaleString('de-DE');
        }
      }
      break;
  }
  sumTable();
}

function toTitleCase(str) {
  return str.replace(
    /\w\S*/g,
    text => text.charAt(0).toUpperCase() + text.substring(1).toLowerCase()
  );
}

function printInvoice() {
  window.print();
}

function sumTable() {
  // Ambil semua elemen yang berisi nilai "SELISIH"
  const nilaiElements = document.querySelectorAll('#tableKeuangan tbody tr td.nilai');
  const masukElements = document.querySelectorAll('#tableKeuangan tbody tr td.masuk');
  const selisihElements = document.querySelectorAll('#tableKeuangan tbody tr td.selisih');

  // Inisialisasi variabel untuk menyimpan total selisih
  let totalNilai = 0;
  let totalMasuk = 0;
  let totalSelisih = 0;

  nilaiElements.forEach(element => {
    const nilaiNilai = parseInt(element.textContent.replace(/\./g, ''));
    totalNilai += nilaiNilai;
  });
  masukElements.forEach(element => {
    const nilaiMasuk = parseInt(element.textContent.replace(/\./g, ''));
    totalMasuk += nilaiMasuk;
  });
  // Iterasi melalui elemen-elemen tersebut dan tambahkan nilai-nilainya
  selisihElements.forEach(element => {
    // Ambil nilai teks dari elemen dan konversi ke angka
    const nilaiSelisih = parseInt(element.textContent.replace(/\./g, ''));

    // Tambahkan nilai ke total selisih
    totalSelisih += nilaiSelisih;
  });

  // Tampilkan hasil penjumlahan
  // console.log('Total Selisih:', totalSelisih);
  var totalN = document.getElementById('nilai');
  totalN.innerHTML = totalNilai.toLocaleString('de-DE');

  var totalM = document.getElementById('masuk');
  totalM.innerHTML = totalMasuk.toLocaleString('de-DE');

  var totalS = document.getElementById('selisih');
  totalS.innerHTML = totalSelisih.toLocaleString('de-DE');

  var trbilang = document.getElementById('terbilang');
  trbilang.innerHTML = angkaTerbilang(totalSelisih);

}
const textArea = document.querySelector('#catatan');
const addCatatan = document.querySelector('#addCatatan');
textArea.addEventListener('keyup', function (event) {
  addCatatan.innerHTML = textArea.value;
});