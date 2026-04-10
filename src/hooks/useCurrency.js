import {useFinanceContext} from './useFinanceContext';
import {formatCurrency as globalFormatCurrency} from '../utils/currencyFormatter';

export const useCurrency = () => {
	const {
		baseCurrency,
		setBaseCurrency,
		rates,
		ratesLoading
	} = useFinanceContext();

	const changeCurrency = (currencyCode) => {
		setBaseCurrency(currencyCode);
	};

	const formatCurrency = (amountInINR) => {
		const numericAmount = Number(amountInINR);
		if (isNaN(numericAmount)) return globalFormatCurrency(0, baseCurrency, baseCurrency === 'INR' ? 'en-IN' : 'en-US');

		let convertedAmount = numericAmount;
		if (rates && baseCurrency !== 'INR') {
			const rate = rates[baseCurrency];
			if (rate) {
				convertedAmount = numericAmount * rate;
			}
		}

		return globalFormatCurrency(convertedAmount, baseCurrency, baseCurrency === 'INR' ? 'en-IN' : 'en-US');
	};

	return {
		baseCurrency,
		changeCurrency,
		formatCurrency,
		loading: ratesLoading
	};
};