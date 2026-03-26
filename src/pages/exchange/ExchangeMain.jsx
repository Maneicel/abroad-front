import '../../styles/exchange/exchange.css';

import { useEffect, useState } from 'react';
import TableauGraph from './TableauGraph';
import FilterBar from './FilterBar';
import ExchangeRateTable from './ExchangeRateTable';
import Pagination from './Pagination';


import { getLatestWeekday, getPreviousWeekday } from './utils/dateUtils';
import { fetchExchangeData } from './utils/api';

export default function ExchangeMain() {
  const [exchangeData, setExchangeData] = useState([]);
  const [filteredData, setFilteredData] = useState([]);
  const [previousData, setPreviousData] = useState({});
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('name');
  const [currentPage, setCurrentPage] = useState(1);
  const [selectedCurrency, setSelectedCurrency] = useState('USD');

  const pageSize = 15;

  // 데이터 로딩
  useEffect(() => {
    const loadData = async () => {
      const today = getLatestWeekday();
      const prev = getPreviousWeekday(today);

      const todayData = await fetchExchangeData(today);
      const prevDataObj = await fetchExchangeData(prev, true);

      const enriched = todayData.map(item => {
        const change = (item.baseRate ?? 0) - (prevDataObj[item.currencyCode] ?? 0);
        return {
          ...item,
          calculatedChangeRate: change,
        };
      });

      setExchangeData(enriched);
      setFilteredData(enriched);
      setPreviousData(prevDataObj);
    };

    loadData();
  }, []);

  // 필터링 및 정렬
  useEffect(() => {
    let result = [...exchangeData];
    const term = searchTerm.toLowerCase();

    if (term.trim() !== '') {
      result = result.filter(item =>
        item.countryName?.toLowerCase().includes(term) ||
        item.currencyName?.toLowerCase().includes(term) ||
        item.currencyCode?.toLowerCase().includes(term)
      );
    }

    if (sortBy === 'name') {
      result.sort((a, b) => (a.countryName || '').localeCompare(b.countryName || '', 'ko-KR'));
    } else if (sortBy === 'change') {
      result.sort((a, b) => Math.abs(b.calculatedChangeRate) - Math.abs(a.calculatedChangeRate));
    }

    setFilteredData(result);
    setCurrentPage(1);
  }, [searchTerm, sortBy, exchangeData]);

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginated = filteredData.slice((currentPage - 1) * pageSize, currentPage * pageSize);

  return (
    <div id="MainBox">
      <div style={{marginTop:"20px", marginBottom:"20px"}}>
        <TableauGraph currencyCode={selectedCurrency}/>
      </div>
      <FilterBar
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        sortBy={sortBy}
        setSortBy={setSortBy}
      />
      <ExchangeRateTable
        style={{marginBottom:"10px"}}
        data={paginated}
        onSelectCurrency={setSelectedCurrency}
      />
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}
