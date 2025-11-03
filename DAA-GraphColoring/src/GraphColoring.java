import java.util.*;

public class GraphColoring {
    private int V;
    private List<List<Integer>> adj;
    private int[] colors;

    public GraphColoring(int vertices) {
        this.V = vertices;
        adj = new ArrayList<>();
        for (int i = 0; i < V; i++) adj.add(new ArrayList<>());
        colors = new int[V];
    }

    public void addEdge(int u, int v) {
        adj.get(u).add(v);
        adj.get(v).add(u);
    }

    public void colorGraph() {
        Arrays.fill(colors, -1);
        colors[0] = 0;
        boolean[] available = new boolean[V];

        for (int u = 1; u < V; u++) {
            Arrays.fill(available, true);
            for (int neighbor : adj.get(u))
                if (colors[neighbor] != -1)
                    available[colors[neighbor]] = false;

            int color;
            for (color = 0; color < V; color++)
                if (available[color])
                    break;

            colors[u] = color;
        }
    }

    public void printColors() {
        for (int i = 0; i < V; i++)
            System.out.println("Node " + i + " ---> Color " + colors[i]);
    }

    public static void main(String[] args) {
        GraphColoring g = new GraphColoring(5);
        g.addEdge(0, 1);
        g.addEdge(0, 2);
        g.addEdge(1, 2);
        g.addEdge(1, 3);
        g.addEdge(2, 4);
        g.colorGraph();
        g.printColors();
    }
}