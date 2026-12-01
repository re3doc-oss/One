import React, { useState } from 'react';
import { Server, Cpu, HardDrive, ShieldCheck, ArrowRight, Check } from 'lucide-react';

interface VpsPageProps {
  onAddToCart: (label: string, price: string, category?: 'hosting' | 'domain' | 'vps' | 'addon') => void;
}

const VPS_TIERS = [
  { id: 'vps-2', name: 'VPS-2 Core', vcpu: '2 vCPU', ram: '4 GB ECC', nvme: '80 GB NVMe', bandwidth: '4 TB', basePrice: 11.99 },
  { id: 'vps-4', name: 'VPS-4 Pro', vcpu: '4 vCPU', ram: '16 GB ECC', nvme: '200 GB NVMe', bandwidth: '8 TB', basePrice: 24.99, featured: true },
  { id: 'vps-8', name: 'VPS-8 Scale', vcpu: '8 vCPU', ram: '32 GB ECC', nvme: '400 GB NVMe', bandwidth: '12 TB', basePrice: 44.99 },
  { id: 'vps-16', name: 'VPS-16 Enterprise', vcpu: '16 vCPU', ram: '64 GB ECC', nvme: '800 GB NVMe', bandwidth: 'Unmetered', basePrice: 79.99 },
];

const OS_OPTIONS = [
  { id: 'ubuntu', label: 'Ubuntu 24.04 LTS', extra: 0 },
  { id: 'debian', label: 'Debian 12 Bookworm', extra: 0 },
  { id: 'alma', label: 'AlmaLinux 9', extra: 0 },
  { id: 'windows', label: 'Windows Server 2022', extra: 12 },
];

const REGION_OPTIONS = [
  { id: 'uk', label: 'London, UK (Docklands)', ping: '14ms UK/EU' },
  { id: 'eu', label: 'Frankfurt, Germany', ping: '18ms Central EU' },
  { id: 'us', label: 'New York, USA', ping: '16ms US East' },
  { id: 'sg', label: 'Singapore APAC', ping: '22ms ASEAN/AU' },
];

export const VpsPage: React.FC<VpsPageProps> = ({ onAddToCart }) => {
  const [selectedTierId, setSelectedTierId] = useState('vps-4');
  const [selectedOsId, setSelectedOsId] = useState('ubuntu');
  const [selectedRegionId, setSelectedRegionId] = useState('uk');
  const [dailySnapshots, setDailySnapshots] = useState(true);
  const [extraIp, setExtraIp] = useState(false);

  const activeTier = VPS_TIERS.find((t) => t.id === selectedTierId) || VPS_TIERS[1];
  const activeOs = OS_OPTIONS.find((o) => o.id === selectedOsId) || OS_OPTIONS[0];
  const activeRegion = REGION_OPTIONS.find((r) => r.id === selectedRegionId) || REGION_OPTIONS[0];

  const totalMonthly = (
    activeTier.basePrice +
    activeOs.extra +
    (dailySnapshots ? 4 : 0) +
    (extraIp ? 3 : 0)
  ).toFixed(2);

  const handleDeployConfigured = () => {
    const label = `${activeTier.name} (${activeOs.label} · ${activeRegion.label})`;
    onAddToCart(label, `$${totalMonthly}/mo`, 'vps');
  };

  return (
    <div className="w-full bg-white">
      {/* Obsidian Developer VPS Split Hero */}
      <section className="w-full bg-[#0B1210] text-white relative overflow-hidden border-b border-white/10 py-12 sm:py-16 lg:py-20">
        <div
          className="absolute inset-0 opacity-[0.06] pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)',
            backgroundSize: '48px 48px',
          }}
        />
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center relative z-10">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[#FFC700] mb-3">
              <span>Dedicated Cloud VPS Infrastructure</span>
              <span aria-hidden="true" className="text-white/30">·</span>
              <span className="text-white/75">AMD EPYC + ECC DDR5</span>
            </div>

            <h1 className="font-display font-extrabold text-[28px] sm:text-[38px] md:text-[44px] lg:text-[50px] leading-[1.08] tracking-[-0.028em] mb-5 text-balance">
              Full Root NVMe Virtual Private Servers Deployed In 45 Seconds
            </h1>

            <p className="text-white/80 text-[15px] sm:text-[17px] max-w-2xl leading-relaxed mb-7 sm:mb-8">
              Guaranteed dedicated AMD EPYC vCPU cores, ECC memory, 10 Gbps
              redundant uplinks, and Linux or Windows OS templates.
            </p>

            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
              <button
                type="button"
                onClick={() =>
                  document.getElementById('vps-configurator')?.scrollIntoView({ behavior: 'smooth' })
                }
                className="min-h-[46px] inline-flex items-center justify-center gap-2 bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[14px] px-6 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
              >
                Configure VPS Node
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onAddToCart('VPS-4 Pro (Ubuntu 24.04 LTS)', '$24.99/mo', 'vps')}
                className="min-h-[46px] bg-white/8 hover:bg-white/14 border border-white/20 text-white font-semibold text-[14px] px-6 py-3 rounded-lg transition-colors cursor-pointer whitespace-nowrap text-center"
              >
                Deploy VPS-4 Pro ($24.99/mo)
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="bg-[#121D19] border border-white/15 rounded-2xl p-6 sm:p-7 shadow-2xl space-y-4">
              <div className="flex items-center justify-between border-b border-white/10 pb-3.5 text-[13px]">
                <span className="font-mono font-bold text-[#FFC700]">
                  KVM Compute Node Blueprint
                </span>
                <span className="text-white/70 font-mono text-[12px]">
                  4 Global Regions
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:gap-3 text-center">
                <div className="bg-black/35 border border-white/10 rounded-xl p-2.5 sm:p-3.5">
                  <div className="text-[10.5px] sm:text-[11px] text-white/60">Up to</div>
                  <div className="font-display font-extrabold text-[16px] sm:text-[20px] text-white tabular-nums mt-0.5 whitespace-nowrap">
                    16 vCPU
                  </div>
                </div>
                <div className="bg-black/35 border border-white/10 rounded-xl p-2.5 sm:p-3.5">
                  <div className="text-[10.5px] sm:text-[11px] text-white/60">ECC RAM</div>
                  <div className="font-display font-extrabold text-[16px] sm:text-[20px] text-[#FFC700] tabular-nums mt-0.5 whitespace-nowrap">
                    64 GB
                  </div>
                </div>
                <div className="bg-black/35 border border-white/10 rounded-xl p-2.5 sm:p-3.5">
                  <div className="text-[10.5px] sm:text-[11px] text-white/60">NVMe</div>
                  <div className="font-display font-extrabold text-[16px] sm:text-[20px] text-[#4ADE80] tabular-nums mt-0.5 whitespace-nowrap">
                    800 GB
                  </div>
                </div>
              </div>

              <div className="bg-black/45 border border-white/10 rounded-xl p-4 font-mono text-[11.5px] sm:text-[12px] text-emerald-200 space-y-1.5 overflow-x-auto">
                <div className="whitespace-nowrap">$ ssh root@node-uk.hostxeon.com</div>
                <div className="text-white/60 whitespace-nowrap">OS: Ubuntu 24.04 / Debian 12 / AlmaLinux / Win22</div>
                <div className="text-[#4ADE80] whitespace-nowrap">Uplink: 10 Gbps + DDoS Protection Active</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive VPS Tier Matrix + Live Configurator */}
      <section id="vps-configurator" className="w-full bg-[#F7F8F7] py-12 sm:py-16 lg:py-20 border-b border-neutral-200/80">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="mb-8">
            <h2 className="font-display font-bold text-[24px] sm:text-[30px] md:text-[34px] lg:text-[38px] text-[#141414]">
              Configure Your Cloud VPS Node
            </h2>
            <p className="text-[14.5px] text-neutral-600 mt-1.5">
              Select a compute tier, operating system, and node location below.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left 8 Cols: Tier Selector + OS + Region */}
            <div className="lg:col-span-8 space-y-6">
              {/* Step 1: Compute Tier */}
              <div className="bg-white rounded-2xl border border-neutral-200 p-6">
                <h3 className="font-display font-bold text-[16px] text-[#141414] mb-4">
                  1. Choose Dedicated Compute Node
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {VPS_TIERS.map((tier) => {
                    const isSelected = tier.id === selectedTierId;
                    return (
                      <button
                        key={tier.id}
                        type="button"
                        onClick={() => setSelectedTierId(tier.id)}
                        className={`text-left rounded-xl p-4 border transition-all cursor-pointer ${
                          isSelected
                            ? 'bg-[#023324] text-white border-[#023324] shadow-md'
                            : 'bg-[#F7F8F7] text-[#141414] border-neutral-200 hover:border-neutral-300'
                        }`}
                      >
                        <div className="flex items-center justify-between mb-1.5">
                          <span className="font-display font-bold text-[15px]">
                            {tier.name}
                          </span>
                          <span
                            className={`font-display font-extrabold text-[16px] tabular-nums ${
                              isSelected ? 'text-[#FFC700]' : 'text-[#023324]'
                            }`}
                          >
                            ${tier.basePrice}/mo
                          </span>
                        </div>
                        <div
                          className={`text-[12px] tabular-nums ${
                            isSelected ? 'text-white/80' : 'text-neutral-600'
                          }`}
                        >
                          {tier.vcpu} · {tier.ram} · {tier.nvme} · {tier.bandwidth}
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 2: Operating System */}
              <div className="bg-white rounded-2xl border border-neutral-200 p-6">
                <h3 className="font-display font-bold text-[16px] text-[#141414] mb-4">
                  2. Select Operating System
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {OS_OPTIONS.map((os) => {
                    const active = os.id === selectedOsId;
                    return (
                      <button
                        key={os.id}
                        type="button"
                        onClick={() => setSelectedOsId(os.id)}
                        className={`flex items-center justify-between px-4 py-3 rounded-xl border text-[13px] font-semibold transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#023324] text-white border-[#023324]'
                            : 'bg-[#F7F8F7] text-[#141414] border-neutral-200 hover:bg-neutral-100'
                        }`}
                      >
                        <span>{os.label}</span>
                        <span
                          className={`text-[11.5px] tabular-nums ${
                            active ? 'text-[#FFC700]' : 'text-neutral-500'
                          }`}
                        >
                          {os.extra === 0 ? 'Included' : `+$${os.extra}/mo`}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Step 3: Data Center & Add-ons */}
              <div className="bg-white rounded-2xl border border-neutral-200 p-6 space-y-5">
                <div>
                  <h3 className="font-display font-bold text-[16px] text-[#141414] mb-3.5">
                    3. Select Data Center Region
                  </h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {REGION_OPTIONS.map((reg) => {
                      const active = reg.id === selectedRegionId;
                      return (
                        <button
                          key={reg.id}
                          type="button"
                          onClick={() => setSelectedRegionId(reg.id)}
                          className={`flex items-center justify-between gap-2 px-4 py-3 rounded-xl border text-[12.5px] font-semibold text-left transition-colors cursor-pointer ${
                            active
                              ? 'bg-[#023324] text-white border-[#023324]'
                              : 'bg-[#F7F8F7] text-[#141414] border-neutral-200 hover:bg-neutral-100'
                          }`}
                        >
                          <span className="min-w-0">{reg.label}</span>
                          <span
                            className={`text-[11px] tabular-nums shrink-0 ${
                              active ? 'text-[#4ADE80]' : 'text-neutral-500'
                            }`}
                          >
                            {reg.ping}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <div className="pt-4 border-t border-neutral-200 grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={() => setDailySnapshots(!dailySnapshots)}
                    className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left cursor-pointer ${
                      dailySnapshots
                        ? 'border-[#023324] bg-[#E8F3EE]/60'
                        : 'border-neutral-200 bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold text-[#141414]">
                        Automated Daily Snapshots
                      </div>
                      <div className="text-[11px] text-neutral-500">
                        7-day point-in-time recovery
                      </div>
                    </div>
                    <span className="text-[12px] font-bold text-[#023324] tabular-nums shrink-0">
                      +$4/mo
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setExtraIp(!extraIp)}
                    className={`flex items-center justify-between gap-3 px-4 py-3 rounded-xl border text-left cursor-pointer ${
                      extraIp
                        ? 'border-[#023324] bg-[#E8F3EE]/60'
                        : 'border-neutral-200 bg-white'
                    }`}
                  >
                    <div className="min-w-0">
                      <div className="text-[13px] font-bold text-[#141414]">
                        Additional Dedicated IPv4
                      </div>
                      <div className="text-[11px] text-neutral-500">
                        Clean static IP + reverse DNS
                      </div>
                    </div>
                    <span className="text-[12px] font-bold text-[#023324] tabular-nums shrink-0">
                      +$3/mo
                    </span>
                  </button>
                </div>
              </div>
            </div>

            {/* Right 4 Cols: Sticky Summary Card */}
            <div className="lg:col-span-4 bg-[#023324] text-white rounded-2xl p-5 sm:p-6 border border-emerald-400/25 shadow-xl lg:sticky lg:top-6">
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-white/15">
                <span className="font-display font-bold text-[17px]">
                  VPS Summary
                </span>
                <Server className="w-4 h-4 text-[#FFC700]" />
              </div>

              <div className="space-y-2.5 text-[12.5px] mb-6">
                <div className="flex justify-between gap-3">
                  <span className="text-white/70 shrink-0">Node Tier</span>
                  <span className="font-bold text-right">{activeTier.name}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/70 shrink-0">Compute</span>
                  <span className="font-semibold tabular-nums text-right">
                    {activeTier.vcpu} · {activeTier.ram}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/70 shrink-0">Storage</span>
                  <span className="font-semibold tabular-nums text-right">{activeTier.nvme}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/70 shrink-0">Operating System</span>
                  <span className="font-semibold text-right">{activeOs.label}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/70 shrink-0">Location</span>
                  <span className="font-semibold text-right">{activeRegion.label}</span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/70 shrink-0">Daily Snapshots</span>
                  <span className="font-semibold text-right">
                    {dailySnapshots ? 'Included (+$4)' : 'None'}
                  </span>
                </div>
                <div className="flex justify-between gap-3">
                  <span className="text-white/70 shrink-0">Extra IPv4</span>
                  <span className="font-semibold text-right">
                    {extraIp ? 'Added (+$3)' : '1 IPv4 Included'}
                  </span>
                </div>
              </div>

              <div className="pt-4 border-t border-white/15 mb-5">
                <div className="text-[11px] text-white/65">Estimated Monthly Total</div>
                <div className="flex items-baseline gap-1 mt-1">
                  <span className="font-display font-extrabold text-[34px] text-[#FFC700] leading-none tabular-nums">
                    ${totalMonthly}
                  </span>
                  <span className="text-[12.5px] text-white/75">/ month</span>
                </div>
              </div>

              <button
                type="button"
                onClick={handleDeployConfigured}
                className="min-h-[46px] w-full bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-bold text-[13.5px] py-3 px-4 rounded-lg inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                Add VPS to Cart
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="mt-4 flex items-center gap-2 text-[11px] text-white/75">
                <Check className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                <span>Full root SSH/RDP · Instant KVM provisioning</span>
              </div>
            </div>
          </div>

          {/* VPS Hardware Pillars */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-12">
            {[
              {
                icon: Cpu,
                title: 'Dedicated vCPU Threads',
                desc: 'Zero noisy neighbors—consistent compute performance under heavy API and database loads.',
              },
              {
                icon: HardDrive,
                title: 'Enterprise NVMe Arrays',
                desc: 'Hardware RAID-10 NVMe drives deliver sustained multi-gigabyte I/O throughput.',
              },
              {
                icon: ShieldCheck,
                title: '10 Gbps + DDoS Protection',
                desc: 'Always-on volumetric network filtering across London, Frankfurt, New York & Singapore.',
              },
            ].map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.title}
                  className="bg-white border border-neutral-200 rounded-xl p-5"
                >
                  <div className="w-9 h-9 rounded-lg bg-[#E8F3EE] text-[#023324] flex items-center justify-center mb-3">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-display font-bold text-[15px] text-[#141414] mb-1">
                    {item.title}
                  </h3>
                  <p className="text-[12.5px] text-neutral-600 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
