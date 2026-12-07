// Soal: Buatlah sebuah program yang mengevaluasi nilai siswa dan memberikan umpan balik berdasarkan nilai tersebut. Jika nilai berada dalam rentang 90 hingga 100, tampilkan pesan "Nilai Anda sangat baik." Jika tidak, tampilkan pesan "Nilai Anda perlu ditingkatkan."
let nilai = 85;
if (nilai >= 90 && nilai <= 100) {
  console.log("Nilai Anda sangat baik.");
} else {
  console.log("Nilai Anda perlu ditingkatkan.");
}

// Soal: Buatlah sebuah program yang mengevaluasi apakah seseorang dapat meminjam laptop dari laboratorium. Seseorang dapat meminjam laptop jika mereka adalah anggota laboratorium dan tidak sedang meminjam laptop. Jika kedua kondisi tersebut terpenuhi, tampilkan pesan "Anda dapat meminjam laptop." Jika tidak, tampilkan pesan "Anda tidak dapat meminjam laptop."
let anggotalab = true;
let meminjamlaptop = false;
if (anggotalab && meminjamlaptop) {
  console.log("Anda dapat meminjam laptop.");
} else {
  console.log("Anda tidak dapat meminjam laptop.");
}

// Soal: Buatlah sebuah program yang mengevaluasi apakah nomor komputer adalah genap atau ganjil. Jika nomor komputer genap, tampilkan pesan "Nomor komputer genap." Jika nomor komputer ganjil, tampilkan pesan "Nomor komputer ganjil."
let nomor_komputer = 30;
if (nomor_komputer % 2 === 0) {
  console.log("Nomor komputer genap.");
} else {
  console.log("Nomor komputer ganjil.");
}


let nomor_komputer2 = 9;
if (nomor_komputer2 % 3 === 0) {
  console.log("Nomor komputer merupakan bilangan kelipatan 3.");
} else {
  console.log("Nomor komputer bukan bilangan kelipatan 3.");
}