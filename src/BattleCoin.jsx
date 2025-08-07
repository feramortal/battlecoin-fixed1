
// BattleCoin - Web Gacha Game (React + Tailwind + Animações)
import { useState, useEffect } from 'react';
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { motion } from "framer-motion";

const rarities = ["Comum", "Incomum", "Raro", "Super Raro", "Épico", "Lendário", "Mítico", "Antigo", "Exótico", "Único"];
const dailyFreeSpins = 5;

const generateCoin = () => {
  const rarity = Math.floor(Math.random() * 10);
  const power = Math.floor(Math.random() * 1000 + rarity * 100);
  return {
    id: Date.now() + Math.random(),
    nome: `Moeda ${Math.floor(Math.random() * 1000)}`,
    personagem: `Figura ${Math.floor(Math.random() * 100)}`,
    valor: (Math.random() * 100).toFixed(2),
    raridade: rarities[rarity],
    poder: power,
  };
};

export default function BattleCoin() {
  const [coins, setCoins] = useState([]);
  const [spinsLeft, setSpinsLeft] = useState(dailyFreeSpins);
  const [gold, setGold] = useState(0);
  const [inventory, setInventory] = useState([]);
  const [collection, setCollection] = useState([]);
  const [newCoin, setNewCoin] = useState(null);

  const spinGacha = () => {
    if (spinsLeft <= 0) return;
    const coin = generateCoin();
    setNewCoin(coin);
    setCoins([...coins, coin]);
    setInventory([...inventory, coin]);
    if (!collection.find(c => c.nome === coin.nome)) {
      setCollection([...collection, coin]);
    }
    setSpinsLeft(spinsLeft - 1);
  };

  const sellCoin = (coin) => {
    setInventory(inventory.filter(c => c.id !== coin.id));
    setGold(gold + Math.floor(parseFloat(coin.valor) * 10));
  };

  const battle = () => {
    if (inventory.length < 2) return alert("Você precisa de pelo menos 2 moedas para batalhar.");
    const [a, b] = [inventory[0], inventory[1]];
    const winner = a.poder > b.poder ? a : b;
    setGold(gold + winner.poder);
    alert(`${winner.nome} venceu! Você ganhou ${winner.poder} de ouro!`);
  };

  return (
    <div className="min-h-screen p-6 bg-cover bg-center text-gray-800" style={{ backgroundImage: "url('https://upload.wikimedia.org/wikipedia/commons/9/91/Old_Map.jpg')" }}>
      <motion.h1 initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: 'spring', duration: 0.8 }} className="text-4xl font-bold text-center mb-4 text-white drop-shadow">
        BattleCoin
      </motion.h1>
      <p className="text-center mb-6 text-white">Colecione moedas antigas, batalhe e complete seu álbum!</p>

      <div className="flex flex-col items-center space-y-4">
        <Button onClick={spinGacha} disabled={spinsLeft <= 0}>Girar Gacha ({spinsLeft} restantes)</Button>
        <Button onClick={battle}>Batalhar</Button>
        <p className="text-white">Ouro: {gold}</p>
      </div>

      {newCoin && (
        <motion.div
          key={newCoin.id}
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="max-w-md mx-auto mt-6 bg-white p-4 rounded-xl shadow-lg border-4 border-yellow-300 text-center"
        >
          <p className="font-bold">🎉 Nova Moeda Obtida!</p>
          <p>{newCoin.nome}</p>
          <p>{newCoin.personagem}</p>
          <p>Raridade: {newCoin.raridade}</p>
          <p>Poder: {newCoin.poder}</p>
        </motion.div>
      )}

      <div className="mt-8">
        <h2 className="text-2xl font-semibold text-white drop-shadow">Inventário</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {inventory.map(coin => (
            <motion.div
              key={coin.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-white shadow">
                <CardContent className="p-4">
                  <p className="font-bold">{coin.nome}</p>
                  <p>Personagem: {coin.personagem}</p>
                  <p>Valor: ${coin.valor}</p>
                  <p>Raridade: {coin.raridade}</p>
                  <p>Poder: {coin.poder}</p>
                  <Button onClick={() => sellCoin(coin)}>Vender</Button>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>

      <div className="mt-8">
        <h2 className="text-2xl font-semibold text-white drop-shadow">Álbum de Coleção</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-4">
          {collection.map(coin => (
            <motion.div
              key={coin.id}
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              transition={{ duration: 0.3 }}
            >
              <Card className="bg-green-100 border border-green-500">
                <CardContent className="p-4">
                  <p className="font-bold">{coin.nome}</p>
                  <p>Raridade: {coin.raridade}</p>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
