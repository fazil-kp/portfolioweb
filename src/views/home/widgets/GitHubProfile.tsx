import React from 'react';
import { PortfolioConst, openExternalUrl } from '../../../core/constants/constants';
import { CustomContainer } from '../../../core/widgets/CustomContainer';

const contributions = [
  [2, 2, 0, 4, 0, 0, 0],
  [2, 2, 4, 2, 0, 2, 0],
  [0, 0, 2, 2, 2, 2, 0],
  [0, 0, 0, 0, 2, 2, 4],
  [4, 2, 4, 0, 2, 0, 2],
  [0, 2, 0, 0, 0, 0, 0],
];

function getContributionColor(level: number): string {
  switch (level) {
    case 1:
      return '#A5D6A7';
    case 2:
      return '#66BB6A';
    case 3:
      return '#43A047';
    case 4:
      return '#2E7D32';
    default:
      return '#E0E0E0';
  }
}

export const GitHubProfile: React.FC = () => {
  return (
    <CustomContainer enableIcon={false} className="p-5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex flex-col items-start gap-3">
          <img
            src="/assets/icons/gitHub.png"
            alt="GitHub"
            className="h-10 w-10 object-contain"
          />
          <span className="text-[16px] font-semibold text-black/85">fazil-kp</span>
          <button
            type="button"
            onClick={() => openExternalUrl(PortfolioConst.gitHubUrl)}
            className="mt-1 cursor-pointer rounded-[6px] border border-[#D1D5DB] bg-[#f6f8fa] px-4 py-[6px] text-[14px] font-bold text-black/85 transition-colors hover:bg-[#eaeef2]"
          >
            Follow
          </button>
        </div>

        <div className="flex min-w-0 shrink items-center justify-end">
          <ContributionGraph />
        </div>
      </div>
    </CustomContainer>
  );
};

const ContributionGraph: React.FC = () => {
  return (
    <div className="flex flex-col">
      {contributions.map((week, rowIdx) => {
        const isLastRow = rowIdx === contributions.length - 1;
        return (
          <div
            key={rowIdx}
            className="flex"
            style={{ marginBottom: isLastRow ? 0 : 11 }}
          >
            {week.map((day, colIdx) => {
              const isLastCol = colIdx === week.length - 1;
              return (
                <div
                  key={colIdx}
                  className="h-3 w-3 rounded-[2px]"
                  style={{
                    backgroundColor: getContributionColor(day),
                    marginRight: isLastCol ? 0 : 9,
                  }}
                />
              );
            })}
          </div>
        );
      })}
    </div>
  );
};
