import React, { useState, useEffect } from 'react';
import { X, Search, Loader2, Check, AlertCircle } from 'lucide-react';
import { TldPricingEntry, parseDomainQuery } from '../data/domainsData';
import { checkLiveDomainAvailability } from '../utils/whoisLookup';

interface QuickDomainRegisterModalProps {
  entry: TldPricingEntry | null;
  onClose: () => void;
  onConfirmAdd: (domainName: string, entry: TldPricingEntry) => void;
}

export const QuickDomainRegisterModal: React.FC<QuickDomainRegisterModalProps> = ({
  entry,
  onClose,
  onConfirmAdd,
}) => {
  const [nameInput, setNameInput] = useState('');
  const [checking, setChecking] = useState(false);
  const [checkResult, setCheckResult] = useState<{
    domain: string;
    status: 'available' | 'taken';
  } | null>(null);

  useEffect(() => {
    setNameInput('');
    setChecking(false);
    setCheckResult(null);
  }, [entry?.tld]);

  if (!entry) return null;

  const handleCheckAndContinue = async (e: React.FormEvent) => {
    e.preventDefault();
    const raw = nameInput.trim();
    if (!raw) return;

    const base = parseDomainQuery(raw).base;
    const candidate = `${base}${entry.tld}`;
    setChecking(true);
    const status = await checkLiveDomainAvailability(candidate);
    setChecking(false);
    setCheckResult({ domain: candidate, status });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-neutral-200">
        <div className="flex items-start justify-between gap-4 pb-4 border-b border-neutral-200 mb-4">
          <div>
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#00A859]">
              Register {entry.tld} · {entry.firstYear} / 1st yr
            </span>
            <h3 className="font-display font-bold text-[20px] text-[#141414] mt-0.5">
              Choose Your {entry.tld} Domain Name
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close modal"
            className="p-1.5 rounded-lg text-neutral-500 hover:bg-neutral-100 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <form onSubmit={handleCheckAndContinue} className="space-y-4">
          <div>
            <label className="block text-[12px] font-bold text-neutral-700 mb-1.5">
              Enter Desired Brand Name
            </label>
            <div className="flex items-center border-2 border-[#023324] rounded-xl overflow-hidden bg-white">
              <Search className="w-4 h-4 text-neutral-400 ml-3 shrink-0" />
              <input
                type="text"
                required
                autoFocus
                value={nameInput}
                onChange={(e) => {
                  setNameInput(e.target.value);
                  if (checkResult) setCheckResult(null);
                }}
                placeholder="e.g. northstar"
                className="flex-1 px-3 py-2.5 text-[16px] sm:text-[14.5px] text-[#141414] focus:outline-none min-w-0"
              />
              <span className="bg-[#F0F6F3] text-[#023324] font-mono font-extrabold text-[14px] px-3 py-2.5 border-l border-neutral-200 shrink-0">
                {entry.tld}
              </span>
            </div>
          </div>

          <button
            type="submit"
            disabled={checking}
            className="min-h-[44px] w-full bg-[#023324] hover:bg-[#044733] text-white font-bold text-[13.5px] rounded-xl inline-flex items-center justify-center gap-2 cursor-pointer"
          >
            {checking && <Loader2 className="w-4 h-4 animate-spin" />}
            {checking ? 'Checking Live Registry...' : 'Check Live Availability'}
          </button>
        </form>

        {checkResult && (
          <div
            className={`mt-4 p-4 rounded-xl border ${
              checkResult.status === 'available'
                ? 'bg-[#E8F5EE] border-[#00A859]/40'
                : 'bg-amber-50 border-amber-300'
            }`}
          >
            <div className="flex items-center justify-between gap-2">
              <div className="min-w-0">
                <div className="font-display font-bold text-[16px] text-[#141414] break-all">
                  {checkResult.domain}
                </div>
                <div className="text-[12px] text-neutral-600 mt-0.5 flex items-center gap-1">
                  {checkResult.status === 'available' ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-[#00A859]" /> Available for{' '}
                      {entry.firstYear}/1st yr (Renews {entry.renewal})
                    </>
                  ) : (
                    <>
                      <AlertCircle className="w-3.5 h-3.5 text-amber-600" /> Already taken — try another name
                    </>
                  )}
                </div>
              </div>
              {checkResult.status === 'available' && (
                <button
                  type="button"
                  onClick={() => {
                    onConfirmAdd(checkResult.domain, entry);
                    onClose();
                  }}
                  className="min-h-[40px] px-4 py-2 rounded-lg bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[12.5px] cursor-pointer shrink-0"
                >
                  Add to Cart
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
