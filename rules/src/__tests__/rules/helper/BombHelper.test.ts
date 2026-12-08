import { MaterialGame } from '@gamepark/rules-api'
import { describe, expect, it } from 'vitest'
import { CaptainFlipRules } from '../../../CaptainFlipRules'
import { CaptainFlipSetup } from '../../../CaptainFlipSetup'
import { BoardType } from '../../../material/board/Board'
import { LocationType } from '../../../material/LocationType'
import { MaterialType } from '../../../material/MaterialType'
import { Character } from '../../../material/tiles/Character'
import { TreasureMapType } from '../../../material/TreasureMapType'
import { BombHelper } from '../../../rules/helper/BombHelper'

const player = 1

// Isla Bomba: bomb space at (2,3), Treasure map space with a bomb once covered at (4,2)
const islaBomba = (treasureMap = TreasureMapType.Gambler) =>
  new CaptainFlipSetup().setup({ players: 2, board: BoardType.BoardI, treasureMap })

/** Takes a tile from the bag and places it on the player's board, face `character` up */
const place = (game: MaterialGame, x: number, y: number, character: Character) => {
  const tile = game.items[MaterialType.CharacterTile]!.find((item) =>
    item.location.type === LocationType.ClothBag && (item.id.front === character || item.id.back === character))!
  tile.location = { type: LocationType.AdventureBoardCharacterTile, player, x, y, rotation: tile.id.front !== character }
}

describe('BombHelper', () => {
  it('counts the uncovered bomb space of Isla Bomba', () => {
    const game = islaBomba()
    expect(new BombHelper(game, player).count).toEqual({ gunners: 0, boardBombs: 1, filledSpaceBombs: 0, inflamedMap: 0 })
  })

  it('a tile on the bomb space hides it', () => {
    const game = islaBomba()
    place(game, 2, 3, Character.Swabby)
    expect(new BombHelper(game, player).boardBombs).toBe(0)
  })

  it('covering the treasure map space adds a bomb', () => {
    const game = islaBomba()
    place(game, 4, 2, Character.Swabby)
    expect(new BombHelper(game, player).filledSpaceBombs).toBe(1)
  })

  it('counts only Gunners face up', () => {
    const game = islaBomba()
    place(game, 0, 0, Character.Gunner)
    place(game, 1, 0, Character.Swabby)
    expect(new BombHelper(game, player).gunners).toBe(1)
  })

  it('bug report: Gunner + bomb space + covered treasure map space = 3 bombs, score 0', () => {
    const game = islaBomba()
    place(game, 3, 0, Character.Gunner)
    place(game, 4, 2, Character.Swabby)
    const helper = new BombHelper(game, player)
    expect(helper.count).toEqual({ gunners: 1, boardBombs: 1, filledSpaceBombs: 1, inflamedMap: 0 })
    expect(helper.total).toBe(3)
    expect(new CaptainFlipRules(game).getScore(player)).toBe(0)
  })

  it('counts the Inflamed map held', () => {
    const game = islaBomba(TreasureMapType.Inflamed)
    const map = game.items[MaterialType.TreasureMapToken]![0]
    map.location = { type: LocationType.PlayerTreasureMapToken, player, x: 0 }
    expect(new BombHelper(game, player).inflamedMap).toBe(1)
  })
})
