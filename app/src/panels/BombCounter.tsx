import { css } from '@emotion/react'
import { CaptainFlipRules } from '@gamepark/captain-flip/CaptainFlipRules'
import { PlayerId } from '@gamepark/captain-flip/PlayerId'
import { FC } from 'react'
import Bomb from '../images/effect/Bomb.png'

/** The boat explodes (score 0) from this many bombs */
const explodingBombs = 3

/** Bombs of the player (Gunners, board spaces, Inflamed map), hidden while there are none.
 *  The count warns one bomb before the explosion, and turns red once the boat has exploded. */
export const BombCounter: FC<{ rules: CaptainFlipRules, player: PlayerId }> = ({ rules, player }) => {
  const bombs = rules.getPlayerGunners(player)
  if (!bombs) return null
  return (
    <div css={counterCss}>
      <div css={tokenCss}><img src={Bomb} alt="" css={bombImgCss}/></div>
      <span css={[countCss, bombs === explodingBombs - 1 && warningCss, bombs >= explodingBombs && explodedCss]}>{bombs}</span>
    </div>
  )
}

const counterCss = css`
  position: relative;
  display: flex;
  align-items: center;
  margin-left: 0.4em;
  /* room for the count badge overlapping the token */
  margin-right: 0.9em;
`

/* a parchment token, like the coin badge: the black bomb stands out on the dark panel */
const tokenCss = css`
  display: flex;
  align-items: center;
  justify-content: center;
  width: 3.2em;
  height: 3.2em;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, #fbf3df 0%, #ead8b0 70%, #d6bf8c 100%);
  box-shadow: 0 0 0 0.12em #5a3a1a, 0 0.15em 0.3em rgba(0, 0, 0, 0.5);
`

const bombImgCss = css`
  width: 2em;
  height: auto;
  margin: 0.15em 0 0 0.1em;
`

/* badge overlapping the bottom right of the token */
const countCss = css`
  position: absolute;
  right: -0.55em;
  bottom: -0.15em;
  font-size: 1.5em;
  font-weight: 800;
  color: white;
  background: rgba(0, 0, 0, 0.85);
  padding: 0.04em 0.25em;
  border-radius: 0.2em;
  line-height: 1.15;
`

const warningCss = css`
  color: #ffa630;
`

const explodedCss = css`
  color: #ff5a4a;
`
