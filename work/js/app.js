const CITY_CODES = {
  tokyo: '130000',
  osaka: '270000',
  fukuoka: '400000',
  sapporo: '016000',
  sendai: '040000',
};

const API_BASE_URL = 'https://www.jma.go.jp/bosai/forecast/data/forecast/';

/**
 * 天気データを取得
 * @param {string} cityCode
 * @returns {Promise<object>}
 */
async function fetchWeatherData(cityCode) {
  const url = `${API_BASE_URL}${cityCode}.json`;
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    return data;
  } catch (error) {
    alert('天気情報の取得に失敗しました。');
    console.error(error);
    return null;
  }
}

/**
 * 天気データを表示
 * @param {object} data
 */
function displayWeather(data) {
  if (!data) return;

  const area = data[0].timeSeries[0].areas[0];
  const tempsArea = data[1].tempAverage.areas[0];

  document.getElementById("publishingOffice").lastElementChild.textContent = data[0].publishingOffice;
  document.getElementById("reportDatetime").lastElementChild.textContent = data[0].reportDatetime;
  document.getElementById("targetArea").lastElementChild.textContent = area.area.name;

  document.getElementById("today").lastElementChild.textContent = area.weathers[0];
  document.getElementById("tomorrow").lastElementChild.textContent = area.weathers[1];
  document.getElementById("dayAfterTomorrow").lastElementChild.textContent = area.weathers[2];

  document.getElementById("todayHighTemperature").lastElementChild.textContent = tempsArea.max + "℃";
  document.getElementById("todayLowTemperature").lastElementChild.textContent = tempsArea.min + "℃";
}

/**
 * 初期化
 */
function initializeApp() {
  document.getElementById("get-weather").addEventListener("click", async () => {
    const cityCode = document.getElementById("city-select").value;
    if (!cityCode) {
      alert("都市を選択してください。");
      return;
    }
    const data = await fetchWeatherData(cityCode);
    displayWeather(data);
  });

}

document.addEventListener("DOMContentLoaded", initializeApp);





