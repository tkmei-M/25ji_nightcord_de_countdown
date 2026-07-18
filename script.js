window.onload = async function () {
  const leftHours = document.getElementById("hour");
  const leftMinutes = document.getElementById("minute");
  const leftSeconds = document.getElementById("second");
  try {
    // 1. JSONデータの読み込み
    const response = await fetch("source/shukujitsu.json");
    const holidays = await response.json();

    const now = new Date();
    let targetTime = null;
    let nextHolidayName = "";

    // 2. 次の祝日（の20時）を探す
    for (const holiday of holidays) {
      // JSONのデータからDateオブジェクトを作成 (時間は20:00:00に設定)
      // 月は0から始まるので -1 する
      const holidayDate = new Date(
        holiday.year,
        holiday.month - 1,
        holiday.day,
        20,
        0,
        0,
      );

      // その祝日の20時が、現在時刻よりも未来であればそれをターゲットにする
      if (holidayDate > now) {
        targetTime = holidayDate.getTime();
        nextHolidayName = holiday.holidayname;
        break; // 最初に見つかった未来の祝日が「次の祝日」
      }
    }

    if (!targetTime) {
      countDown.textContent = "次の祝日データがありません";
      return;
    }

    // 3. カウントダウン関数の実行
    function updateCountDown() {
      const currentTime = new Date().getTime();
      const distance = targetTime - currentTime;

      // --- 時間計算の処理 ---
      const hours = Math.floor(distance / (1000 * 60 * 60));
      const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((distance % (1000 * 60)) / 1000);
      leftHours.textContent = String(hours).padStart(2, "0");
      leftMinutes.textContent = String(minutes).padStart(2, "0");
      leftSeconds.textContent = String(seconds).padStart(2, "0");

      // カウントダウン終了時の処理
      if (distance <= 0) {
        clearInterval(interval); // タイマーを止める
        countDown.textContent = "00:00:00";

        // 指定したURLにリダイレクト
        const redirectUrl = "https://youtu.be/WkGgD_RF5V8?si=IQftLhrGsThBp7Rt"; // きっと、届くはず＿＿＿＿
        window.location.href = redirectUrl;
      }
    }

    const interval = setInterval(updateCountDown, 1000);
    updateCountDown();
  } catch (error) {
    console.error("データの読み込みに失敗しました:", error);
    countDown.textContent = "エラーが発生しました";
  }
};
