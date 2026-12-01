import React, { useState } from 'react';
import {
  Server,
  Cpu,
  HardDrive,
  Terminal,
  ArrowRight,
  Check,
} from 'lucide-react';
import { PageId } from '../types/navigation';

interface VpsInfrastructureShowcaseProps {
  onNavigate: (page: PageId) => void;
  onAddToCart: (
    label: string,
    price: string,
    category?: 'hosting' | 'domain' | 'vps' | 'addon'
  ) => void;
}

const VPS_SHOWCASE_TIERS = [
  {
    id: 'vps-2',
    name: 'VPS-2 Starter',
    price: '$12.99/mo',
    vcpu: '2 vCPU Cores',
    ram: '4 GB ECC RAM',
    nvme: '100 GB NVMe',
    bandwidth: '5 TB @ 10 Gbps',
    command: 'ssh root@vps2.hostxeon.com · ubuntu-24.04-lts · docker ready',
  },
  {
    id: 'vps-4',
    name: 'VPS-4 Pro',
    price: '$24.99/mo',
    vcpu: '4 vCPU Cores',
    ram: '16 GB ECC RAM',
    nvme: '200 GB NVMe',
    bandwidth: 'Unmetered 10 Gbps',
    command: 'ssh root@vps4.hostxeon.com · node-22 · nginx-http3 · postgres',
  },
  {
    id: 'vps-8',
    name: 'VPS-8 Scale',
    price: '$44.99/mo',
    vcpu: '8 vCPU Cores',
    ram: '32 GB ECC RAM',
    nvme: '400 GB NVMe',
    bandwidth: 'Unmetered 10 Gbps',
    command: 'ssh root@vps8.hostxeon.com · k3s-cluster · dedicated-ipv4',
  },
] as const;

export const VpsInfrastructureShowcase: React.FC<VpsInfrastructureShowcaseProps> = ({
  onNavigate,
  onAddToCart,
}) => {
  const [selectedTierId, setSelectedTierId] = useState<'vps-2' | 'vps-4' | 'vps-8'>('vps-4');
  const activeTier =
    VPS_SHOWCASE_TIERS.find((t) => t.id === selectedTierId) ?? VPS_SHOWCASE_TIERS[1];

  return (
    <section
      id="vps-showcase"
      className="w-full bg-[#041D15] text-white py-12 sm:py-16 lg:py-20 border-b border-white/10"
    >
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 xl:gap-14 items-center">
        {/* Left 6 Columns: Interactive Root VPS Spec & Terminal Card */}
        <div className="lg:col-span-6 order-2 lg:order-1">
          <div className="bg-[#082A1E] border border-white/15 rounded-2xl p-4 sm:p-6 shadow-2xl space-y-5">
            {/* Tier Selector */}
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/10">
              <span className="inline-flex items-center gap-2 font-display font-bold text-[14.5px] sm:text-[15px] text-[#FFC700]">
                <Server className="w-4 h-4 shrink-0" />
                Live VPS Hardware Preview
              </span>
              <span className="text-[11px] sm:text-[11.5px] font-mono text-[#4ADE80]">
                KVM Isolated · 99.9% SLA
              </span>
            </div>

            <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
              {VPS_SHOWCASE_TIERS.map((tier) => (
                <button
                  key={tier.id}
                  type="button"
                  onClick={() => setSelectedTierId(tier.id)}
                  className={`min-h-[58px] p-2.5 sm:p-3 rounded-xl border text-left transition-colors cursor-pointer ${
                    selectedTierId === tier.id
                      ? 'bg-[#FFC700] border-[#FFC700] text-[#141414]'
                      : 'bg-white/5 border-white/10 text-white hover:bg-white/10'
                  }`}
                >
                  <div className="text-[10.5px] sm:text-[11.5px] font-bold truncate">{tier.name}</div>
                  <div className="font-display font-extrabold text-[13px] sm:text-[16px] tabular-nums whitespace-nowrap mt-0.5">
                    {tier.price}
                  </div>
                </button>
              ))}
            </div>

            {/* Hardware Allocation Metrics */}
            <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
              <div className="bg-[#031710] border border-white/10 rounded-xl p-3 sm:p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-white/60">
                  <Cpu className="w-3.5 h-3.5 text-[#FFC700] shrink-0" />
                  Compute Allocation
                </div>
                <div className="font-display font-bold text-[15px] sm:text-[17px] mt-1 tabular-nums">
                  {activeTier.vcpu}
                </div>
              </div>
              <div className="bg-[#031710] border border-white/10 rounded-xl p-3 sm:p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-white/60">
                  <Server className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                  Memory (DDR5 ECC)
                </div>
                <div className="font-display font-bold text-[15px] sm:text-[17px] mt-1 tabular-nums text-[#FFC700]">
                  {activeTier.ram}
                </div>
              </div>
              <div className="bg-[#031710] border border-white/10 rounded-xl p-3 sm:p-3.5">
                <div className="flex items-center gap-1.5 text-[11px] text-white/60">
                  <HardDrive className="w-3.5 h-3.5 text-[#4ADE80] shrink-0" />
                  RAID-10 Storage
                </div>
                <div className="font-display font-bold text-[15px] sm:text-[17px] mt-1 tabular-nums text-[#4ADE80]">
                  {activeTier.nvme}
                </div>
              </div>
              <div className="bg-[#031710] border border-white/10 rounded-xl p-3 sm:p-3.5">
                <div className="text-[11px] text-white/60">Network Uplink</div>
                <div className="font-display font-bold text-[15px] sm:text-[17px] mt-1 tabular-nums">
                  {activeTier.bandwidth}
                </div>
              </div>
            </div>

            {/* Root Terminal Snippet */}
            <div className="bg-black/50 border border-white/10 rounded-xl p-3.5 font-mono text-[11.5px] text-emerald-300 flex items-center gap-2 overflow-x-auto">
              <Terminal className="w-4 h-4 text-[#FFC700] shrink-0" />
              <span className="whitespace-nowrap">{activeTier.command}</span>
            </div>
          </div>
        </div>

        {/* Right 6 Columns: HostGator-Style VPS Power Pitch */}
        <div className="lg:col-span-6 order-1 lg:order-2 space-y-6">
          <div>
            <p className="text-[13px] font-bold text-[#FFC700] mb-2">
              Dedicated Cloud VPS Servers
            </p>
            <h2 className="font-display font-bold text-[26px] sm:text-[34px] md:text-[38px] lg:text-[42px] leading-[1.1] tracking-[-0.025em] text-white text-balance">
              Scale Effortlessly With Full Root-Access NVMe VPS
            </h2>
            <p className="text-[15px] sm:text-[16px] text-white/80 mt-4 leading-relaxed max-w-xl">
              Need dedicated CPU, isolated memory, and full root SSH for growing stores or SaaS backends? Spin up Ubuntu, Debian, or Windows Cloud VPS nodes in under 55 seconds.
            </p>
          </div>

          <ul className="space-y-3 text-[14px] text-white/90">
            {[
              'Dedicated AMD EPYC vCPU cores with zero noisy neighbors',
              'Full root SSH access, Docker/Kubernetes & custom OS images',
              'Dedicated IPv4 + IPv6 with 10 Gbps DDoS-mitigated uplinks',
              'Instant vertical upgrades without migrating files or IP addresses',
            ].map((line) => (
              <li key={line} className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-[#4ADE80] shrink-0 mt-0.5" strokeWidth={2.5} />
                <span>{line}</span>
              </li>
            ))}
          </ul>

          <div className="flex flex-col sm:flex-row sm:items-center gap-3 pt-1">
            <button
              type="button"
              onClick={() => onNavigate('vps')}
              className="min-h-[46px] bg-[#FFC700] hover:bg-[#F2BD00] text-[#141414] font-extrabold text-[14px] px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
            >
              Configure VPS Server
              <ArrowRight className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() =>
                onAddToCart(
                  `${activeTier.name} (Ubuntu 24.04 LTS)`,
                  activeTier.price,
                  'vps'
                )
              }
              className="min-h-[46px] bg-white/10 hover:bg-white/15 border border-white/20 text-white font-bold text-[13.5px] px-5 py-3 rounded-xl transition-colors cursor-pointer"
            >
              Deploy {activeTier.name} ({activeTier.price})
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
