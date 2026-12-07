function pesan(params) {
    console.log("sekarang fungsi berhasil");
}


try {
    pesan()
} catch (err) {
    console.log("ada yang salah: " + err.name);
    
}

function bagiangka(a,b) {
    if (b=== 0) {
        throw new Error("tidak boleh menggunakan 0!");
        
    }else if (typeof a !== 'number') {
        throw new Error("harus menggunakan angka!");
    }
    
    
    return a/b;
}

try {
  console.log(bagiangka("!",2));
  
    
} catch (err) {
    console.log("ada kesalahan:"+err.message);
    
}

