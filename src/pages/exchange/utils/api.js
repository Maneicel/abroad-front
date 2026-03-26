export async function fetchExchangeData(date, isPrevious = false) {
  try {
    const res = await fetch(`http://43.202.4.30/api/exchange?searchDate=${date}`);
    if (!res.ok) throw new Error('API 호출 실패');
    const json = await res.json();
    if (isPrevious) {
      return json.reduce((acc, item) => {
        acc[item.currencyCode] = item.baseRate;
        return acc;
      }, {});
    }
    return json;
  } catch (err) {
    console.error('fetchExchangeData 에러:', err);
    return isPrevious ? {} : [];
  }
}
