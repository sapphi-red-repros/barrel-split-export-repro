class HeavyService {
  run() {
    return "heavy";
  }
}

// Mixed barrel: own export + re-export

const createService = () => new HeavyService();

console.log(createService().run());
