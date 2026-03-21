const form = document.getElementById('rsvpForm');
const messageDiv = document.getElementById('message');
const submitBtn = document.getElementById('submitBtn');

form.addEventListener('submit', function(e) {
  e.preventDefault();
  
  submitBtn.disabled = true;
  submitBtn.textContent = 'Đang gửi...';

  const fullName = document.getElementById('fullName').value;
  const phone = document.getElementById('phone').value;
  const attendance = document.querySelector('input[name="attendance"]:checked').value;
  const guests = document.getElementById('guests').value;
  const note = document.getElementById('note').value;

  const formData = new FormData();
  formData.append('Tên_khách_mời', fullName);
  formData.append('Số_điện_thoại', phone);
  formData.append('Tham_dự_không?', attendance);
  formData.append('Số_lượng_khách_đi_cùng', guests);
  formData.append('Ghi_chú', note);

  fetch(form.action, {
    method: 'POST',
    body: formData
  })
  .then(response => {
    messageDiv.classList.remove('error');
    messageDiv.classList.add('success');
    messageDiv.textContent = '✓ Xác nhận tham dự thành công! Cảm ơn bạn.';
    form.reset();
  })
  .catch(error => {
    messageDiv.classList.remove('success');
    messageDiv.classList.add('error');
    messageDiv.textContent = '✗ Có lỗi xảy ra. Vui lòng thử lại.';
    console.error('Error:', error);
  })
  .finally(() => {
    submitBtn.disabled = false;
    submitBtn.textContent = 'Gửi Xác Nhận';
  });
});

const audio = document.getElementById('weddingMusic');
const musicToggle = document.getElementById('musicToggle');

// Function để phát nhạc lần đầu khi user tương tác
function playAudioOnInteraction() {
  audio.play().then(() => {
    // Phát thành công, remove listener
    document.removeEventListener('click', playAudioOnInteraction);
    document.removeEventListener('touchstart', playAudioOnInteraction);
    // Cập nhật nút toggle
    if (musicToggle) {
      musicToggle.querySelector('span').textContent = 'Nhạc: Tắt';
    }
  }).catch(error => {
    console.error('Không thể phát nhạc:', error);
  });
}

// Thêm listener cho click và touch để phát nhạc lần đầu
document.addEventListener('click', playAudioOnInteraction);
document.addEventListener('touchstart', playAudioOnInteraction);

if (musicToggle) {
  musicToggle.addEventListener('click', function() {
    if (audio.paused) {
      audio.play().then(() => {
        this.querySelector('span').textContent = 'Nhạc: Tắt';
      }).catch(error => {
        console.error('Không thể phát nhạc:', error);
        // Có thể hiển thị thông báo cho người dùng
      });
    } else {
      audio.pause();
      this.querySelector('span').textContent = 'Nhạc: Bật';
    }
  });
}

document.querySelectorAll('header a').forEach(link => {
  link.addEventListener('click', function (e) {
    e.preventDefault();
    const section = document.querySelector(this.getAttribute('href'));
    window.scrollTo({ top: section.offsetTop - 60, behavior: 'smooth' });
  });
});

const header = document.querySelector('header');
window.addEventListener('scroll', () => {
  if (window.scrollY > 150) header.classList.add('visible');
  else header.classList.remove('visible');
});

// RSVP attendance logic
const attendanceRadios = document.querySelectorAll('input[name="attendance"]');
const guestsSelect = document.getElementById('guests');
function updateGuestOptions() {
  const attendance = document.querySelector('input[name="attendance"]:checked');
  if (!attendance) return;
  const value = attendance.value;
  
  Array.from(guestsSelect.options).slice(1).forEach(opt => opt.remove());
  
  if (value === "Có tham dự") {
    guestsSelect.innerHTML = `
      <option value="">-- Chọn số khách --</option>
      <option value="1">1 người</option>
      <option value="2">2 người</option>
      <option value="3">3 người</option>
      <option value="4">4 người</option>
      <option value="5">5 người trở lên</option>
    `;
  } else if (value === "Không thể tham dự") {
    guestsSelect.innerHTML = `
      <option value="">-- Chọn số khách --</option>
      <option value="0">Không thể tham dự</option>
    `;
    guestsSelect.value = "0";
  }
}

attendanceRadios.forEach(r => r.addEventListener('change', updateGuestOptions));
updateGuestOptions();

const events = {
  ceremony: new Date('2026-03-30T13:00:00').getTime(),
  reception: new Date('2026-03-29T16:00:00').getTime()
};

let currentEvent = 'ceremony';

function updateCountdown() {
  const weddingDate = events[currentEvent];
  const now = new Date().getTime();
  const gap = weddingDate - now;

  const days = Math.max(0, Math.floor(gap / (1000 * 60 * 60 * 24)));
  const hours = Math.max(0, Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)));
  const minutes = Math.max(0, Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60)));
  const seconds = Math.max(0, Math.floor((gap % (1000 * 60)) / 1000));

  document.getElementById('days').textContent = days.toString().padStart(2, '0');
  document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
  document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
  document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
}

document.querySelectorAll('.event-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.event-btn').forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    currentEvent = btn.dataset.event;
    updateCountdown();
  });
});

updateCountdown();
setInterval(updateCountdown, 1000);