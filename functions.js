
var $window = $(window), gardenCtx, gardenCanvas, $garden, garden;
var clientWidth = $(window).width();
var clientHeight = $(window).height();

$(function () {
    // setup garden
	$loveHeart = $("#loveHeart");
	var offsetX = $loveHeart.width() / 2;
	var offsetY = $loveHeart.height() / 2;
    $garden = $("#garden");
    gardenCanvas = $garden[0];
	gardenCanvas.width = $("#loveHeart").width();
    gardenCanvas.height = $("#loveHeart").height()
    gardenCtx = gardenCanvas.getContext("2d");
    gardenCtx.globalCompositeOperation = "lighter";
    garden = new Garden(gardenCtx, gardenCanvas);
	
	$("#content").css("width", $loveHeart.width() + $("#code").width());
	$("#content").css("height", Math.max($loveHeart.height(), $("#code").height()));
	$("#content").css("margin-top", Math.max(($window.height() - $("#content").height()) / 2, 10));
	$("#content").css("margin-left", Math.max(($window.width() - $("#content").width()) / 2, 10));

    // renderLoop
    setInterval(function () {
        garden.render();
    }, Garden.options.growSpeed);
});

$(window).resize(function() {
    var newWidth = $(window).width();
    var newHeight = $(window).height();
    if (newWidth != clientWidth && newHeight != clientHeight) {
        location.replace(location);
    }
});

function getHeartPoint(angle) {
    // Radius menentukan seberapa besar lingkaran bunganya
    // Kita buat agak besar (220) supaya tulisan di tengah tidak tertabrak bunga
    var radius = 220; 
    
    var x = radius * Math.cos(angle);
    var y = radius * Math.sin(angle);
    
    return new Array(offsetX + x, offsetY + y);
}

function startHeartAnimation() {
    var interval = 50;
    var angle = 0; // Mulai dari 0
    var heart = new Array();
    var animationTimer = setInterval(function () {
        var bloom = getHeartPoint(angle);
        var draw = true;
        for (var i = 0; i < heart.length; i++) {
            var p = heart[i];
            var distance = Math.sqrt(Math.pow(p[0] - bloom[0], 2) + Math.pow(p[1] - bloom[1], 2));
            if (distance < Garden.options.bloomRadius.max * 1.5) {
                draw = false;
                break;
            }
        }
        if (draw) {
            heart.push(bloom);
            garden.createRandomBloom(bloom[0], bloom[1]);
        }
        
        // 6.3 adalah nilai dari 2 * PI (satu putaran penuh lingkaran)
        if (angle >= 6.3) {
            clearInterval(animationTimer);
            showMessages();
        } else {
            angle += 0.1; // Kecepatan menggambar lingkaran
        }
    }, interval);
}

(function($) {
	$.fn.typewriter = function() {
		this.each(function() {
			var $ele = $(this), str = $ele.html(), progress = 0;
			$ele.html('');
			var timer = setInterval(function() {
				var current = str.substr(progress, 1);
				if (current == '<') {
					progress = str.indexOf('>', progress) + 1;
				} else {
					progress++;
				}
				$ele.html(str.substring(0, progress) + (progress & 1 ? '_' : ''));
				if (progress >= str.length) {
					clearInterval(timer);
				}
			}, 75);
		});
		return this;
	};
})(jQuery);

function timeElapse(date){
    var current = new Date(); // Mengambil waktu sekarang
    // DIBALIK: Target (date) dikurangi waktu sekarang (current) agar tidak minus
    var seconds = (Date.parse(date) - Date.parse(current)) / 1000;
    
    // Jika waktu sudah lewat, kita set ke 0 agar tidak berantakan
    if (seconds < 0) seconds = 0;

    var days = Math.floor(seconds / (3600 * 24));
    seconds = seconds % (3600 * 24);
    
    var hours = Math.floor(seconds / 3600);
    // Hapus kode yang menambah "0" di depan agar tidak jadi "0-16"
    
    seconds = seconds % 3600;
    var minutes = Math.floor(seconds / 60);
    
    seconds = Math.floor(seconds % 60);

    // Hasil tampilan yang lebih bersih
    var result = "<span class=\"digit\">" + days + "</span> days <span class=\"digit\">" + hours + "</span> hours <span class=\"digit\">" + minutes + "</span> minutes <span class=\"digit\">" + seconds + "</span> seconds"; 
    $("#elapseClock").html(result);
}

function showMessages() {
	adjustWordsPosition();
	$('#messages').fadeIn(5000, function() {
		showLoveU();
	});
}

function adjustWordsPosition() {
    $('#words').css("position", "absolute");
    
    var garden = $("#garden");
    var words = $('#words');
    
    var gardenOffset = garden.offset();
    var gardenHeight = garden.height();
    var gardenWidth = garden.width();

    // 1. KE ATAS: Kita kurangi lebih banyak (dari -20 menjadi -40) agar naik ke tengah
    var topPosition = gardenOffset.top + (gardenHeight / 2) - (words.height() / 2) - 80;
    
    // 2. KE KIRI: Kita tambah pengurangnya (dari -10 menjadi -30) agar bergeser ke kiri
    var leftPosition = gardenOffset.left + (gardenWidth / 2) - (words.width() / 2) - 65;

    $('#words').css("top", topPosition);
    $('#words').css("left", leftPosition);
}

function adjustCodePosition() {
	$('#code').css("margin-top", ($("#garden").height() - $("#code").height()) / 2);
}

function showLoveU() {
	$('#loveu').fadeIn(3000);
}