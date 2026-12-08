import { css } from '@emotion/react'
import { CaptainFlipRules } from '@gamepark/captain-flip/CaptainFlipRules'
import { BoardType } from '@gamepark/captain-flip/material/board/Board'
import { LocationType } from '@gamepark/captain-flip/material/LocationType'
import { MaterialType } from '@gamepark/captain-flip/material/MaterialType'
import { PlayerId } from '@gamepark/captain-flip/PlayerId'
import { BombHelper } from '@gamepark/captain-flip/rules/helper/BombHelper'
import { Memory } from '@gamepark/captain-flip/rules/Memory'
import { PlayMoveButton } from '@gamepark/react-game'
import { MaterialMoveBuilder } from '@gamepark/rules-api'
import { FC } from 'react'
import { Trans } from 'react-i18next'

/** Where the bombs of an exploded boat come from, when not all of them are Gunners.
 *  The (?) opens the board help, which explains the bomb spaces. */
export const BombDetail: FC<{ rules: CaptainFlipRules, player: PlayerId }> = ({ rules, player }) => {
  const helper = new BombHelper(rules.game, player)
  if (helper.total < 3 || helper.total === helper.gunners) return null
  const boardBombs = helper.boardBombs + helper.filledSpaceBombs
  const board = rules.remind<BoardType>(Memory.Board)
  const parts = [
    helper.gunners > 0 && <Trans key="gunners" i18nKey="scoring.bombs.gunners" defaults="{number, plural, one{# Gunner bomb} other{# Gunner bombs}}" values={{ number: helper.gunners }}/>,
    boardBombs > 0 && <Trans key="board" i18nKey="scoring.bombs.board" defaults="{number, plural, one{# board bomb} other{# board bombs}}" values={{ number: boardBombs }}/>,
    helper.inflamedMap > 0 && <Trans key="inflamed" i18nKey="scoring.bombs.inflamed" defaults="1 Inflamed map bomb"/>
  ].filter(Boolean)
  return (
    <div css={detailCss}>
      {parts.map((part, index) => <span key={index}>{index > 0 && ' + '}{part}</span>)}
      {boardBombs > 0 && (
        <PlayMoveButton css={helpCss} local
                        move={MaterialMoveBuilder.displayMaterialHelp(MaterialType.AdventureBoard, { id: board, location: { type: LocationType.AdventureBoard } })}>
          ?
        </PlayMoveButton>
      )}
    </div>
  )
}

const detailCss = css`
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  justify-content: center;
  gap: 0.3em;
  font-size: 0.7em;
  font-style: italic;
  color: #8b1e1e;
`

const helpCss = css`
  width: 1.5em;
  height: 1.5em;
  padding: 0;
  border-radius: 50%;
  font-style: normal;
  font-weight: bold;
`
