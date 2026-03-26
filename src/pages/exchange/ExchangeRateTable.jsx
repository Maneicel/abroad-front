export default function ExchangeRateTable({ data, onSelectCurrency }) {
  return (
    <div className="country-list">
      <table>
        <thead>
          <tr>
            <th>국기</th>
            <th>국가명</th>
            <th>통화</th>
            <th>환율 (원)</th>
            <th>전일대비</th>
          </tr>
        </thead>
        <tbody>
          {data.length === 0 ? (
            <tr><td colSpan="5" style={{ textAlign: 'center' }}>표시할 데이터가 없습니다.</td></tr>
          ) : (
            data.map((item, idx) => {
              if (!item || item.countryName === '알 수 없음') return null;
              const change = item.calculatedChangeRate;
              const changeDisplay =
                change > 0 ? `▲ ${change.toFixed(2)}` :
                change < 0 ? `▼ ${Math.abs(change).toFixed(2)}` : '-';
              const changeClass = change > 0 ? 'increase' : change < 0 ? 'decrease' : '';
              return (
                <tr key={idx} onClick={() => onSelectCurrency(item.currencyCode)}>
                  <td><img src={item.flagUrl} alt={`${item.countryName} 국기`} /></td>
                  <td>{item.countryName}</td>
                  <td>{item.currencyName} ({item.currencyCode})</td>
                  <td>{typeof item.baseRate === 'number' ? item.baseRate.toFixed(2) : '-'}</td>
                  <td className={changeClass}>{changeDisplay}</td>
                </tr>
              );
            })
          )}
        </tbody>
      </table>
    </div>
  );
}