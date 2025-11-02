import Hero from "@/components/Hero";
import PipelineFlow from "@/components/PipelineFlow";
import StageCard from "@/components/StageCard";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <PipelineFlow />
      
      <section className="max-w-6xl mx-auto px-6 py-12">
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">
            Build Your Own DevOps Pipeline
          </h2>
          <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
            This guide walks you through creating a complete CI/CD pipeline from start to finish.
            You'll integrate GitHub for version control, use Jenkins to automate builds, containerize with Docker,
            and deploy to Kubernetes for production-grade orchestration.
          </p>
        </div>
      </section>
      
      <main className="max-w-6xl mx-auto px-6 pb-12 space-y-8">
        <StageCard
          number="01"
          title="GitHub & Jenkins Integration"
          goal="When code is pushed, automatically trigger your build pipeline"
          color="primary"
          steps={[
            "Create a GitHub repository for your application (Java, Node.js, or any language)",
            "Set up Jenkins on your infrastructure or use a managed service",
            "Connect Jenkins to GitHub using webhooks for instant notifications",
            "Create a Jenkinsfile that defines your build steps: checkout, build, test",
            "Test the integration by pushing code and watching Jenkins respond automatically"
          ]}
          tools={["GitHub", "Jenkins", "Git", "Webhooks", "Jenkinsfile"]}
        />

        <StageCard
          number="02"
          title="Build & Package Your Application"
          goal="Compile your code and create deployment-ready artifacts"
          color="warning"
          steps={[
            "Choose a build tool for your tech stack (Maven/Gradle for Java, npm/Yarn for JavaScript)",
            "Add build and test stages to your Jenkinsfile",
            "Run your test suite to catch issues early",
            "Package the compiled code into an artifact (JAR, ZIP, etc.)",
            "Optionally add code quality checks with tools like SonarQube"
          ]}
          tools={["Maven", "Gradle", "npm", "Jenkins", "SonarQube"]}
        />

        <StageCard
          number="03"
          title="Containerize with Docker"
          goal="Package your application in a Docker container for consistency across environments"
          color="primary"
          steps={[
            "Write a Dockerfile that describes your application's runtime environment",
            "Use Jenkins to automatically build the Docker image after each successful build",
            "Push your image to a container registry (Docker Hub, AWS ECR, or similar)"
          ]}
          tools={["Docker", "Jenkins", "Docker Hub", "ECR", "Nexus"]}
          codeExample={
            <div>
              <p className="text-sm text-muted-foreground mb-2">Example Dockerfile:</p>
              <pre className="text-sm text-secondary">
                <code>{`FROM openjdk:17-jdk-slim
COPY target/myapp.jar /app/myapp.jar
ENTRYPOINT ["java", "-jar", "/app/myapp.jar"]`}</code>
              </pre>
            </div>
          }
        />

        <StageCard
          number="04"
          title="Test Locally"
          goal="Verify your containerized application works correctly before deployment"
          color="secondary"
          steps={[
            "Run your Docker container locally to ensure it starts properly",
            "Test your application's APIs and functionality using a browser or Postman",
            "Check the logs to ensure everything is running smoothly"
          ]}
          tools={["Docker", "Docker Compose", "Postman"]}
          codeExample={
            <div>
              <p className="text-sm text-muted-foreground mb-2">Run container locally:</p>
              <pre className="text-sm text-secondary">
                <code>{`docker run -d -p 8080:8080 myapp:latest`}</code>
              </pre>
            </div>
          }
        />

        <StageCard
          number="05"
          title="Deploy to Kubernetes"
          goal="Run your application at scale with automatic orchestration and management"
          color="accent"
          steps={[
            "Create a Kubernetes deployment manifest describing how your app should run",
            "Create a service manifest to expose your application to users",
            "Deploy your manifests using kubectl",
            "Configure Jenkins to automatically deploy new versions after successful tests"
          ]}
          tools={["Kubernetes", "Minikube", "EKS", "GKE", "AKS", "Jenkins", "Helm"]}
          codeExample={
            <div className="space-y-4">
              <div>
                <p className="text-sm text-muted-foreground mb-2">deployment.yaml:</p>
                <pre className="text-sm text-accent">
                  <code>{`apiVersion: apps/v1
kind: Deployment
metadata:
  name: myapp-deployment
spec:
  replicas: 2
  selector:
    matchLabels:
      app: myapp
  template:
    metadata:
      labels:
        app: myapp
    spec:
      containers:
      - name: myapp
        image: myrepo/myapp:latest
        ports:
        - containerPort: 8080`}</code>
                </pre>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">service.yaml:</p>
                <pre className="text-sm text-accent">
                  <code>{`apiVersion: v1
kind: Service
metadata:
  name: myapp-service
spec:
  type: NodePort
  selector:
    app: myapp
  ports:
  - port: 8080
    targetPort: 8080
    nodePort: 30080`}</code>
                </pre>
              </div>
              <div>
                <p className="text-sm text-muted-foreground mb-2">Deploy commands:</p>
                <pre className="text-sm text-accent">
                  <code>{`kubectl apply -f deployment.yaml
kubectl apply -f service.yaml
kubectl get pods
kubectl get services`}</code>
                </pre>
              </div>
            </div>
          }
        />
      </main>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="bg-gradient-card border border-border rounded-2xl p-8 animate-fade-in">
          <h2 className="text-3xl font-bold mb-6 text-center">What You'll Achieve</h2>
          <p className="text-lg text-muted-foreground mb-8 text-center">
            After implementing this pipeline, you'll have a professional, scalable deployment system that handles everything from code commits to production deployments:
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            <div className="flex items-start gap-3">
              <div className="text-primary text-2xl">🔗</div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Code to Build</h3>
                <p className="text-muted-foreground">Automatically trigger builds when code is pushed</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-warning text-2xl">🧱</div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Tested & Packaged</h3>
                <p className="text-muted-foreground">Your code is tested and ready for deployment</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-primary text-2xl">��</div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Containerized</h3>
                <p className="text-muted-foreground">Run consistently anywhere with Docker</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-secondary text-2xl">🧪</div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Verified Locally</h3>
                <p className="text-muted-foreground">Everything works before going to production</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-accent text-2xl">☸️</div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Kubernetes Ready</h3>
                <p className="text-muted-foreground">Scale with confidence in production</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="text-primary text-2xl">🚀</div>
              <div>
                <h3 className="font-semibold text-lg mb-1">Zero-Downtime Deployments</h3>
                <p className="text-muted-foreground">Push updates without interrupting users</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-border py-8">
        <div className="max-w-6xl mx-auto px-6 text-center text-muted-foreground">
          <p className="text-lg font-semibold mb-2">Master Modern DevOps</p>
          <p>Build, deploy, and scale applications with confidence using industry best practices</p>
        </div>
      </footer>
    </div>
  );
};

export default Index;
