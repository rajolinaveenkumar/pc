import React from 'react';

type InputProps = {
  label: string
  value: number | string
  onChange: React.ChangeEventHandler<HTMLInputElement>
  readOnly?: boolean
  isBold?: boolean
}

const LabelInput: React.FC<InputProps> = ({ label, value, onChange, readOnly = false, isBold = false }) => (
  <div className="flex flex-col gap-1">
    <label className={`text-xs ${isBold ? 'text-blue-600 font-semibold' : 'text-gray-700'}`}>{label}</label>
    <input
      type="number"
      value={value as any}
      onChange={onChange}
      readOnly={readOnly}
      maxLength={5}
      className={`px-2 py-2 text-xs border border-gray-300 rounded focus:outline-none focus:ring-1 focus:ring-blue-500 ${
        readOnly ? 'bg-gray-100 cursor-not-allowed' : 'bg-white'
      }`}
    />
  </div>
)

const CardBoxCalculator: React.FC = () => {
  const [length, setLength] = React.useState<number>(0)
  const [bredth, setBredth] = React.useState<number>(0)
  const [hight, setHight] = React.useState<number>(0)
  const [topGSM, setTopGSM] = React.useState<number>(120)
  const [topBF, setTopBF] = React.useState<number>(16)
  const [bFluteGsm, setBFluteGsm] = React.useState<number>(120)
  const [bFluteBF, setBFluteBF] = React.useState<number>(16)
  const [bLinerGsm, setBLinerGsm] = React.useState<number>(120)
  const [bLinerBF, setBLinerBF] = React.useState<number>(16)
  const [cFluteGsm, setCFluteGsm] = React.useState<number>(0)
  const [cFluteBF, setCFluteBF] = React.useState<number>(0)
  const [cLinerGsm, setCLinerGsm] = React.useState<number>(0)
  const [cLinerBF, setCLinerBF] = React.useState<number>(0)
  const [aFluteGsm, setAFluteGsm] = React.useState<number>(0)
  const [aFluteBF, setAFluteBF] = React.useState<number>(0)
  const [aLinerGsm, setALinerGsm] = React.useState<number>(0)
  const [aLinerBF, setALinerBF] = React.useState<number>(0)
  const [topPr, setTopPr] = React.useState<number>(30)
  const [bFlutePr, setBFlutePr] = React.useState<number>(30)
  const [bLinerPr, setBLinerPr] = React.useState<number>(30)
  const [cFlutePr, setCFlutePr] = React.useState<number>(30)
  const [cLinerPr, setCLinerPr] = React.useState<number>(30)
  const [aFlutePr, setAFlutePr] = React.useState<number>(30)
  const [aLinerPr, setALinerPr] = React.useState<number>(30)
  const [ratePerKg, setRatePerKg] = React.useState<number>(10)
  const [printingCharges, setPrintingCharges] = React.useState<number>(0)
  const [transportCharges, setTransportCharges] = React.useState<number>(0)
  const [margin, setMargin] = React.useState<number>(5)
  const [total, setTotal] = React.useState<number>(0)
  const [deckleSize, setDeckleSize] = React.useState<number>(0)
  const [deckleLength, setDeckleLength] = React.useState<number>(0)

  const resetAll = () => {
    setLength(0);
    setBredth(0);
    setHight(0);
    setTopGSM(120);
    setTopBF(16);
    setBFluteGsm(120);
    setBFluteBF(16);
    setBLinerGsm(120);
    setBLinerBF(16);
    setCFluteGsm(0);
    setCFluteBF(0);
    setCLinerGsm(0);
    setCLinerBF(0);
    setAFluteGsm(0);
    setAFluteBF(0);
    setALinerGsm(0);
    setALinerBF(0);
    setTopPr(30);
    setBFlutePr(30);
    setBLinerPr(30);
    setCFlutePr(30);
    setCLinerPr(30);
    setAFlutePr(30);
    setALinerPr(30);
    setRatePerKg(10);
    setPrintingCharges(0);
    setTransportCharges(0);
    setMargin(5);
    setTotal(0);
    setDeckleSize(0);
    setDeckleLength(0);
  };

  const ceilToThreeDecimals = (num: number) => Math.ceil(num * 1000) / 1000

  React.useEffect(() => {
    setDeckleSize((bredth + hight + 20) / 10);
    setDeckleLength((length + bredth + length + bredth + 50) / 10);
  }, [length, bredth, hight]);

  const wastage = 1.05;
  const b = 1.35,
    c = 1.45,
    a = 1.45;

  const wprTop = ceilToThreeDecimals(
    ((deckleSize / 100) * (deckleLength / 100) * (topGSM / 1000)) * wastage
  );
  const wprBF = ceilToThreeDecimals(
    ((deckleSize / 100) * (deckleLength / 100) * (bFluteGsm / 1000) * b) * wastage
  );
  const wprBL = ceilToThreeDecimals(
    ((deckleSize / 100) * (deckleLength / 100) * (bLinerGsm / 1000)) * wastage
  );
  const wprCF = ceilToThreeDecimals(
    ((deckleSize / 100) * (deckleLength / 100) * (cFluteGsm / 1000) * c) * wastage
  );
  const wprCL = ceilToThreeDecimals(
    ((deckleSize / 100) * (deckleLength / 100) * (cLinerGsm / 1000)) * wastage
  );
  const wprAF = ceilToThreeDecimals(
    ((deckleSize / 100) * (deckleLength / 100) * (aFluteGsm / 1000) * a) * wastage
  );
  const wprAL = ceilToThreeDecimals(
    ((deckleSize / 100) * (deckleLength / 100) * (aLinerGsm / 1000)) * wastage
  );

  const board = ceilToThreeDecimals(wprTop + wprBF + wprBL + wprCF + wprCL + wprAF + wprAL);
  const box = ceilToThreeDecimals(board / 1);

  const ciprTop = ceilToThreeDecimals(topPr * wprTop);
  const ciprBF = ceilToThreeDecimals(bFlutePr * wprBF);
  const ciprBL = ceilToThreeDecimals(bLinerPr * wprBL);
  const ciprCF = ceilToThreeDecimals(cFlutePr * wprCF);
  const ciprCL = ceilToThreeDecimals(cLinerPr * wprCL);
  const ciprAF = ceilToThreeDecimals(aFlutePr * wprAF);
  const ciprAL = ceilToThreeDecimals(aLinerPr * wprAL);

  const costPerBox = ciprTop + ciprBF + ciprBL + ciprCF + ciprCL + ciprAF + ciprAL;
  const valueBox = ceilToThreeDecimals(box * ratePerKg);
  const totalCalc = ceilToThreeDecimals(
    (costPerBox + valueBox + printingCharges + transportCharges) * (margin / 100)
  );
  const totalCost = costPerBox + valueBox + printingCharges + totalCalc;
  const price = ceilToThreeDecimals(totalCost);
  return (
    <div className="p-4 sm:p-6 min-h-screen bg-gray-50">
      <div className="max-w-6xl mx-auto space-y-4 sm:space-y-6">
        <div className="flex justify-between items-center">
          <h1 className="text-lg sm:text-2xl font-bold text-blue-600">Card Box Calculator</h1>
          <button onClick={resetAll} className="px-3 py-1 text-xs sm:text-sm text-red-600 font-semibold rounded hover:bg-red-50" title="Refresh">
            ↻
          </button>
        </div>

        <form className="grid grid-cols-1 gap-4 sm:gap-6">
          <section className="bg-white p-4 sm:p-4 rounded shadow">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-start">
              <div className="sm:col-span-2">
                <h2 className="text-xs sm:text-lg font-semibold text-gray-800 mb-2">Box Dimensions</h2>
                <div className="grid grid-cols-3 gap-2">
                  <LabelInput label="Length" value={length} onChange={(e) => setLength(Number((e.target as HTMLInputElement).value))} />
                  <LabelInput label="Breadth" value={bredth} onChange={(e) => setBredth(Number((e.target as HTMLInputElement).value))} />
                  <LabelInput label="Height" value={hight} onChange={(e) => setHight(Number((e.target as HTMLInputElement).value))} />
                </div>
                <div className="grid grid-cols-3 gap-2 mt-2 items-start">
                  <div className="bg-white p-2 rounded border border-gray-200">
                    <p className="text-xs text-gray-600">Total Cost</p>
                    <p className="text-lg font-bold text-red-700">{totalCost.toFixed(2)}</p>
                  </div>
                  <div />
                  <div className="bg-white p-2 rounded border border-gray-200">
                    <p className="text-xs text-gray-600">Price</p>
                    <p className="text-lg font-bold text-green-700">{price.toFixed(2)}</p>
                  </div>
                </div>
              </div>

              <div className="sm:col-span-1">
                <div className="space-y-2">
                  <LabelInput label="SIZE" value={deckleSize.toFixed(2)} onChange={(e) => setDeckleSize(Number((e.target as HTMLInputElement).value))} isBold />
                  <LabelInput label="DECKLE L" value={deckleLength.toFixed(2)} onChange={(e) => setDeckleLength(Number((e.target as HTMLInputElement).value))} isBold />
                </div>
              </div>
            </div>
          </section>

          <section className="bg-white p-2 sm:p-4 rounded shadow">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <h2 className="text-xs sm:text-lg font-semibold text-gray-800 mb-2">Paper Layers</h2>
                <div className="space-y-2">
                  <div className="grid grid-cols-2 gap-2">
                    <LabelInput label="Top GSM" value={topGSM} onChange={(e) => setTopGSM(Number((e.target as HTMLInputElement).value))} />
                    <LabelInput label="Top BF" value={topBF} onChange={(e) => setTopBF(Number((e.target as HTMLInputElement).value))} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <LabelInput label="BF GSM" value={bFluteGsm} onChange={(e) => setBFluteGsm(Number((e.target as HTMLInputElement).value))} />
                    <LabelInput label="BF BF" value={bFluteBF} onChange={(e) => setBFluteBF(Number((e.target as HTMLInputElement).value))} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <LabelInput label="BL GSM" value={bLinerGsm} onChange={(e) => setBLinerGsm(Number((e.target as HTMLInputElement).value))} />
                    <LabelInput label="BL BF" value={bLinerBF} onChange={(e) => setBLinerBF(Number((e.target as HTMLInputElement).value))} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <LabelInput label="CF GSM" value={cFluteGsm} onChange={(e) => setCFluteGsm(Number((e.target as HTMLInputElement).value))} />
                    <LabelInput label="CF BF" value={cFluteBF} onChange={(e) => setCFluteBF(Number((e.target as HTMLInputElement).value))} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <LabelInput label="CL GSM" value={cLinerGsm} onChange={(e) => setCLinerGsm(Number((e.target as HTMLInputElement).value))} />
                    <LabelInput label="CL BF" value={cLinerBF} onChange={(e) => setCLinerBF(Number((e.target as HTMLInputElement).value))} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <LabelInput label="AF GSM" value={aFluteGsm} onChange={(e) => setAFluteGsm(Number((e.target as HTMLInputElement).value))} />
                    <LabelInput label="AF BF" value={aFluteBF} onChange={(e) => setAFluteBF(Number((e.target as HTMLInputElement).value))} />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <LabelInput label="AL GSM" value={aLinerGsm} onChange={(e) => setALinerGsm(Number((e.target as HTMLInputElement).value))} />
                    <LabelInput label="AL BF" value={aLinerBF} onChange={(e) => setALinerBF(Number((e.target as HTMLInputElement).value))} />
                  </div>
                </div>
              </div>

              <div>
                <h2 className="text-xs sm:text-lg font-semibold text-gray-800 mb-2">Rates & Conversion</h2>
                <div className="grid grid-cols-2 gap-2">
                  <LabelInput label="Top PR" value={topPr} onChange={(e) => setTopPr(Number((e.target as HTMLInputElement).value))} />
                  <LabelInput label="Rate/KG" value={ratePerKg} onChange={(e) => setRatePerKg(Number((e.target as HTMLInputElement).value))} />
                  <LabelInput label="Val/BOX" value={valueBox.toFixed(3)} onChange={() => {}} readOnly isBold />
                  <LabelInput label="Printing" value={printingCharges} onChange={(e) => setPrintingCharges(Number((e.target as HTMLInputElement).value))} />
                  <LabelInput label="Transport" value={transportCharges} onChange={(e) => setTransportCharges(Number((e.target as HTMLInputElement).value))} />
                  <LabelInput label="Margin %" value={margin} onChange={(e) => setMargin(Number((e.target as HTMLInputElement).value))} />
                </div>
              </div>
            </div>
          </section>

          {/* Results moved into Box Dimensions section */}
        </form>
      </div>
    </div>
  );
};

export default CardBoxCalculator;
