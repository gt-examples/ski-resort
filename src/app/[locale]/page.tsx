import { T, Num, Branch } from "gt-next";
import { getGT } from "gt-next/server";
import { conditions, lifts, trails } from "@/lib/data";

export default async function ConditionsPage() {
  const gt = await getGT();

  const openLifts = lifts.filter((l) => l.status === "open").length;
  const totalLifts = lifts.length;
  const totalTrails = trails.length;
  const openTrails = trails.filter(
    (t) => t.snowDepthCm > 50
  ).length;

  return (
    <div className="space-y-8">
      <T>
        <div>
          <h1 className="text-2xl font-bold text-neutral-100">
            Mountain Conditions
          </h1>
          <p className="text-sm text-neutral-500 mt-1">
            Current conditions at Alpine Peak Resort
          </p>
        </div>
      </T>

      {/* Quick stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        <T>
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
            <p className="text-xs text-neutral-500 uppercase tracking-wider">Temperature</p>
            <p className="text-2xl font-bold text-neutral-100 mt-1">
              <Num>{conditions.temperatureC}</Num>°C
            </p>
          </div>
        </T>
        <T>
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
            <p className="text-xs text-neutral-500 uppercase tracking-wider">Wind Speed</p>
            <p className="text-2xl font-bold text-neutral-100 mt-1">
              <Num>{conditions.windSpeedKmh}</Num> km/h
            </p>
          </div>
        </T>
        <T>
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
            <p className="text-xs text-neutral-500 uppercase tracking-wider">Fresh Snow (24h)</p>
            <p className="text-2xl font-bold text-neutral-100 mt-1">
              <Num>{conditions.snowfallLast24hCm}</Num> cm
            </p>
          </div>
        </T>
        <T>
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-4">
            <p className="text-xs text-neutral-500 uppercase tracking-wider">Fresh Snow (48h)</p>
            <p className="text-2xl font-bold text-neutral-100 mt-1">
              <Num>{conditions.snowfallLast48hCm}</Num> cm
            </p>
          </div>
        </T>
      </div>

      {/* Snow depth & overview */}
      <div className="grid sm:grid-cols-2 gap-4">
        <T>
          <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5 space-y-4">
            <h2 className="text-lg font-semibold text-neutral-100">Snow Depth</h2>
            <div className="space-y-3">
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-400">Base</span>
                <span className="text-sm font-medium text-neutral-200">
                  <Num>{conditions.snowDepthBaseCm}</Num> cm
                </span>
              </div>
              <div className="w-full bg-neutral-800 rounded-full h-2">
                <div
                  className="bg-sky-500 h-2 rounded-full"
                  style={{ width: `${(conditions.snowDepthBaseCm / 200) * 100}%` }}
                />
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-400">Summit</span>
                <span className="text-sm font-medium text-neutral-200">
                  <Num>{conditions.snowDepthSummitCm}</Num> cm
                </span>
              </div>
              <div className="w-full bg-neutral-800 rounded-full h-2">
                <div
                  className="bg-sky-500 h-2 rounded-full"
                  style={{ width: `${(conditions.snowDepthSummitCm / 200) * 100}%` }}
                />
              </div>
            </div>
          </div>
        </T>
        <div className="bg-neutral-900 border border-neutral-800 rounded-lg p-5 space-y-4">
          <T>
            <h2 className="text-lg font-semibold text-neutral-100">Mountain Overview</h2>
          </T>
          <div className="space-y-3">
            <T>
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-400">Lifts Open</span>
                <span className="text-sm font-medium text-neutral-200">
                  <Num>{openLifts}</Num> / <Num>{totalLifts}</Num>
                </span>
              </div>
            </T>
            <T>
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-400">Trails Open</span>
                <span className="text-sm font-medium text-neutral-200">
                  <Num>{openTrails}</Num> / <Num>{totalTrails}</Num>
                </span>
              </div>
            </T>
            <T>
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-400">Visibility</span>
                <span className="text-sm font-medium text-neutral-200">
                  <Branch
                    branch={conditions.visibility}
                    clear="Clear"
                    partly-cloudy="Partly Cloudy"
                    overcast="Overcast"
                    fog="Fog"
                  />
                </span>
              </div>
            </T>
            <T>
              <div className="flex justify-between items-center">
                <span className="text-sm text-neutral-400">Avalanche Risk</span>
                <span className="text-sm font-medium text-neutral-200">
                  <Branch
                    branch={conditions.avalancheRisk}
                    low="Low"
                    moderate="Moderate"
                    considerable="Considerable"
                    high="High"
                  />
                </span>
              </div>
            </T>
          </div>
        </div>
      </div>
    </div>
  );
}
