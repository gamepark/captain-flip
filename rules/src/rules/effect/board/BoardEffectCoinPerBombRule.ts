import { BoardSpaceType } from '../../../material/board/description/BoardSpaceType'
import { BombHelper } from '../../helper/BombHelper'
import { BaseBoardEffect } from './BaseBoardEffect'

type BoardEffectCoinPerBomb = { type: BoardSpaceType, value: number }

export class BoardEffectCoinPerBombRule extends BaseBoardEffect<BoardEffectCoinPerBomb> {
  getCoins() {
    return this.bombCount * this.effect.effect.value
  }

  get bombCount() {
    const { gunners, boardBombs, filledSpaceBombs } = new BombHelper(this.game, this.player).count
    // TODO: count bombs from treasure map cards (Carte Enflammée)
    return gunners + boardBombs + filledSpaceBombs
  }
}
