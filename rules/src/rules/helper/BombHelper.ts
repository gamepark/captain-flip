import { MaterialGame, MaterialRulesPart } from '@gamepark/rules-api'
import { hasBombWhenFilled, isBombEffect } from '../../material/board/description/BoardSpaceGuards'
import { LocationType } from '../../material/LocationType'
import { MaterialType } from '../../material/MaterialType'
import { Character } from '../../material/tiles/Character'
import { PlayerId } from '../../PlayerId'
import { getCharacter } from '../GetCharacter'
import { BoardHelper } from './BoardHelper'
import { TreasureMapHelper } from './TreasureMapHelper'

/** Every source of a Bomb symbol in a player's play area. */
export type BombCount = {
  /** Gunner tiles face up on the board */
  gunners: number
  /** Bomb spaces of the board still uncovered (Isla Bomba) */
  boardBombs: number
  /** Covered spaces that carry a bomb once filled (Isla Bomba) */
  filledSpaceBombs: number
  /** Inflamed treasure map held */
  inflamedMap: number
}

export class BombHelper extends MaterialRulesPart {
  constructor(game: MaterialGame, readonly player: PlayerId) {
    super(game)
  }

  get gunners() {
    return this.boardTiles.filter((item) => getCharacter(item) === Character.Gunner).length
  }

  /** Board spaces that are a bomb while uncovered */
  get bombSpaces() {
    return new BoardHelper(this.game).places.filter((place) => isBombEffect(place.effect))
  }

  /** Board spaces that give a bomb once covered */
  get bombWhenFilledSpaces() {
    return new BoardHelper(this.game).places.filter((place) => hasBombWhenFilled(place.effect))
  }

  get boardBombs() {
    return this.bombSpaces.filter((place) => !this.isOccupied(place.x, place.y)).length
  }

  get filledSpaceBombs() {
    return this.bombWhenFilledSpaces.filter((place) => this.isOccupied(place.x, place.y)).length
  }

  get inflamedMap() {
    return new TreasureMapHelper(this.game, this.player).bombCount
  }

  get count(): BombCount {
    return {
      gunners: this.gunners,
      boardBombs: this.boardBombs,
      filledSpaceBombs: this.filledSpaceBombs,
      inflamedMap: this.inflamedMap
    }
  }

  /** All the bombs: 3 or more and the player scores 0 */
  get total() {
    return this.gunners + this.boardBombs + this.filledSpaceBombs + this.inflamedMap
  }

  private get boardTiles() {
    return this.material(MaterialType.CharacterTile)
      .location(LocationType.AdventureBoardCharacterTile)
      .player(this.player)
  }

  private isOccupied(x: number, y: number) {
    return this.boardTiles.filter((item) => item.location.x === x && item.location.y === y).length > 0
  }
}
