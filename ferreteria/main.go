package main

import (
	"fmt"
	"log"
	"os"

	"github.com/pelletier/go-toml"
)

func main() {
	archivo := "2025-06-14-NELSON-PC-resultado.toml"

	file, err := os.ReadFile(archivo)
	if err != nil {
		log.Fatal(err)
	}

	tree, err := toml.Load(string(file))
	if err != nil {
		log.Fatal(err)
	}

	fmt.Println("📅 Fecha:", tree.Get("info_general.fecha"))
	fmt.Println("🖥️ Nombre PC:", tree.Get("info_general.nombre_pc"))
	fmt.Println("🔌 Estado de conexión:", tree.Get("info_general.estado_conexion"))

	fmt.Println("\n🧠 Sistema Operativo")
	fmt.Println("Nombre:", tree.Get("sistema_operativo.nombre"))
	fmt.Println("Versión:", tree.Get("sistema_operativo.version"))

	fmt.Println("\n🌐 Red")
	fmt.Println("IP:", tree.Get("red.ip"))
	fmt.Println("Máscara:", tree.Get("red.mascara"))
	fmt.Println("Gateway:", tree.Get("red.default_gateway"))

	fmt.Println("\n🛠️ Hardware")
	fmt.Println("CPU:", tree.Get("hardware.cpu"))
	fmt.Println("RAM (GB):", tree.Get("hardware.ram_gb"))
	fmt.Println("Disco C (GB):", tree.Get("hardware.disco_c_gb"))
}
