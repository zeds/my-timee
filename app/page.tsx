'use client';

import { useState } from 'react';

export default function Home() {
  const [yenAmount, setYenAmount] = useState<string>('');
  const [vndAmount, setVndAmount] = useState<string>('');
  const [exchangeRate, setExchangeRate] = useState<number | null>(null);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string>('');

  const fetchExchangeRate = async () => {
    setLoading(true);
    setError('');
    try {
      const response = await fetch('https://api.exchangerate-api.com/v4/latest/JPY');
      const data = await response.json();
      const rate = data.rates.VND;
      setExchangeRate(rate);
      return rate;
    } catch (err) {
      setError('為替レートの取得に失敗しました');
      return null;
    } finally {
      setLoading(false);
    }
  };

  const convertYenToVnd = async () => {
    const rate = await fetchExchangeRate();
    if (rate && yenAmount) {
      const result = parseFloat(yenAmount) * rate;
      setVndAmount(result.toFixed(2));
    }
  };

  const convertVndToYen = async () => {
    const rate = await fetchExchangeRate();
    if (rate && vndAmount) {
      const result = parseFloat(vndAmount) / rate;
      setYenAmount(result.toFixed(2));
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-zinc-900">
      <main className="flex w-full max-w-md flex-col gap-8 rounded-lg bg-white p-8 shadow-lg dark:bg-zinc-800">
        <h1 className="text-3xl font-bold text-center text-zinc-900 dark:text-zinc-50">
          Hello Tom!
        </h1>
        
        <div className="flex flex-col gap-6">
          {/* 日本円入力 */}
          <div className="flex flex-col gap-2">
            <label htmlFor="yen" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              日本円 (JPY)
            </label>
            <input
              id="yen"
              type="number"
              value={yenAmount}
              onChange={(e) => setYenAmount(e.target.value)}
              placeholder="金額を入力"
              className="rounded-lg border border-zinc-300 px-4 py-3 text-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-50"
            />
          </div>

          {/* ベトナムドン入力 */}
          <div className="flex flex-col gap-2">
            <label htmlFor="vnd" className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
              ベトナムドン (VND)
            </label>
            <input
              id="vnd"
              type="number"
              value={vndAmount}
              onChange={(e) => setVndAmount(e.target.value)}
              placeholder="金額を入力"
              className="rounded-lg border border-zinc-300 px-4 py-3 text-lg focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 dark:border-zinc-600 dark:bg-zinc-700 dark:text-zinc-50"
            />
          </div>

          {/* 変換ボタン */}
          <div className="flex flex-col gap-3">
            <button
              onClick={convertYenToVnd}
              disabled={loading || !yenAmount}
              className="rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-blue-700 disabled:bg-zinc-400 disabled:cursor-not-allowed"
            >
              {loading ? '変換中...' : 'YEN → VND'}
            </button>
            
            <button
              onClick={convertVndToYen}
              disabled={loading || !vndAmount}
              className="rounded-lg bg-green-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-green-700 disabled:bg-zinc-400 disabled:cursor-not-allowed"
            >
              {loading ? '変換中...' : 'VND → YEN'}
            </button>
          </div>

          {/* 為替レート表示 */}
          {exchangeRate && (
            <div className="rounded-lg bg-zinc-100 p-4 text-center dark:bg-zinc-700">
              <p className="text-sm text-zinc-600 dark:text-zinc-300">
                現在の為替レート
              </p>
              <p className="text-lg font-semibold text-zinc-900 dark:text-zinc-50">
                1 JPY = {exchangeRate.toFixed(2)} VND
              </p>
            </div>
          )}

          {/* エラー表示 */}
          {error && (
            <div className="rounded-lg bg-red-100 p-4 text-center dark:bg-red-900">
              <p className="text-sm text-red-700 dark:text-red-200">
                {error}
              </p>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}
