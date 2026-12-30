import { MapPin, Phone } from 'lucide-react';
import { DISTRICTS } from '../../data/krishiData';
import type { FarmerProfile } from '../../types';
import { SupportPinGraphic } from '../AgriScenes';

interface LocalSupportViewProps {
  profile: FarmerProfile;
}

export default function LocalSupportView({ profile }: LocalSupportViewProps) {
  const district =
    DISTRICTS.find((item) => item.id === profile.districtId) ?? DISTRICTS[0];
  const talukName = profile.taluk || district.taluks[0] || district.name;
  const mapsQuery = encodeURIComponent(
    `Raitha Samparka Kendra ${talukName} ${district.name}`
  );

  return (
    <div className="space-y-7">
      <div className="rounded-2xl overflow-hidden bg-gradient-to-r from-[#17304F] via-[#1E3A5F] to-[#2B6299] text-white px-6 py-6 sm:px-7 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3 min-w-0">
          <SupportPinGraphic />
          <div>
            <p className="text-xs font-medium text-[#BFDCFC]">
              Reference information · Sample contacts and broadcasts are not live-verified
            </p>
            <h1 className="mt-1 text-2xl sm:text-3xl font-bold text-white">
              Local Agricultural Support (RSK)
            </h1>
            <p className="mt-1 text-sm text-white/85">
              {talukName} Division · {district.name} District · {district.region}
            </p>
          </div>
        </div>
        <div className="rounded-xl bg-white/12 border border-white/15 px-4 py-2.5 shrink-0">
          <p className="text-xs text-white/80">Selected taluk</p>
          <p className="text-base font-semibold text-[#FDE08D]">{talukName}</p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-5">
        <section className="border border-[#CBE0F5] dark:border-[#23394D] rounded-xl bg-[#F2F7FD] dark:bg-[#121D27] p-6 flex flex-col justify-between gap-5">
          <div>
            <p className="text-xs font-medium text-[#245687] dark:text-[#7BB4EA]">
              RSK Contact (Sample)
            </p>
            <h2 className="mt-1 text-lg font-semibold text-[#17211B] dark:text-[#ECF1EE]">
              Assistant Director of Agriculture
            </h2>
            <p className="mt-2 font-mono text-xl font-semibold tabular-nums text-[#1E3A5F] dark:text-[#93C5F5]">
              080-23412345
            </p>
            <p className="mt-1.5 text-xs text-[#4C5C6C] dark:text-[#9EB0C0]">
              Placeholder directory number — verify your local taluk RSK office via raitamitra.karnataka.gov.in.
            </p>
          </div>
          <a
            href="tel:08023412345"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1E3A5F] text-white hover:bg-[#264C7D] dark:bg-[#2B6299] dark:hover:bg-[#3573B0] transition-colors w-fit"
          >
            <Phone className="w-4 h-4" />
            <span>Call sample number</span>
          </a>
        </section>

        <section className="border border-[#CBE3D0] dark:border-[#233B2A] rounded-xl bg-[#EFF7F0] dark:bg-[#131F16] p-6 flex flex-col justify-between gap-5">
          <div>
            <p className="text-xs font-medium text-[#1B5E3A] dark:text-[#66D195]">
              Office hours (Typical)
            </p>
            <h2 className="mt-1 text-lg font-semibold text-[#17211B] dark:text-[#ECF1EE]">
              Monday – Saturday
            </h2>
            <p className="mt-2 font-mono text-base font-medium tabular-nums text-[#17211B] dark:text-[#ECF1EE]">
              10:00 AM – 5:30 PM IST
            </p>
            <p className="mt-1.5 text-xs text-[#4A5E4E] dark:text-[#9AB09F]">
              Closed on second Saturdays, Sundays, and state government holidays.
            </p>
          </div>
          <a
            href={`https://www.google.com/maps/search/${mapsQuery}`}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg bg-[#1B5E3A] text-white hover:bg-[#144A2D] dark:bg-[#2F7D52] dark:hover:bg-[#3A9161] transition-colors w-fit"
          >
            <MapPin className="w-4 h-4" />
            <span>Find RSK on Maps</span>
          </a>
        </section>
      </div>

      <section className="border border-[#DCE2DA] dark:border-[#24302A] rounded-xl bg-white dark:bg-[#131A16] p-6 space-y-4">
        <div>
          <h2 className="text-base font-semibold text-[#17211B] dark:text-[#ECF1EE]">
            Sample broadcasts for {talukName}
          </h2>
          <p className="text-xs text-[#B45309] dark:text-[#E59C47] mt-0.5">
            Demo / unverified announcements — confirm stock and dates directly with your local RSK
          </p>
        </div>

        <ul className="divide-y divide-[#EEF1EC] dark:divide-[#1F2A24] text-sm">
          <li className="py-3.5">
            <p className="font-medium text-[#17211B] dark:text-[#ECF1EE]">Seed distribution</p>
            <p className="text-[#55635A] dark:text-[#9AA89E] mt-0.5">
              High-yield paddy seeds typically offered at subsidized rates ahead of Kharif sowing windows.
            </p>
          </li>
          <li className="py-3.5">
            <p className="font-medium text-[#17211B] dark:text-[#ECF1EE]">Soil testing camp</p>
            <p className="text-[#55635A] dark:text-[#9AA89E] mt-0.5">
              Check mobile soil testing van schedules near {profile.village || talukName}.
            </p>
          </li>
          <li className="py-3.5">
            <p className="font-medium text-[#17211B] dark:text-[#ECF1EE]">Input stock verification</p>
            <p className="text-[#55635A] dark:text-[#9AA89E] mt-0.5">
              Confirm urea, DAP, and micronutrient availability before travelling to the taluk warehouse.
            </p>
          </li>
        </ul>
      </section>
    </div>
  );
}
