pipeline {
    agent any

    stages {
        stage('Git Clone') {
            steps {
                git branch: 'master', url: 'https://github.com/malaksayeb/student-management-system.git'
            }
        }

        stage('Maven Build') {
            steps {
                dir('backend/studentmanagement') {
                    sh 'chmod +x mvnw && ./mvnw -B -q clean package -DskipTests'
                }
            }
        }

        stage('Building image') {
            steps {
                sh 'docker build -t malaksayeb/student-db:1.0.0 ./database'
                sh 'docker build -t malaksayeb/student-backend:1.0.0 ./backend/studentmanagement'
                sh 'docker build -t malaksayeb/student-frontend:1.0.0 ./frontend'
                sh 'docker build -t malaksayeb/student-prometheus:1.0.0 ./monitoring/prometheus'
                sh 'docker build -t malaksayeb/student-grafana:1.0.0 ./monitoring/grafana'
            }
        }

        stage('Deploy Image') {
            steps {
                withCredentials([usernamePassword(credentialsId: 'dockerhub-creds', usernameVariable: 'DOCKER_USER', passwordVariable: 'DOCKER_PASS')]) {
                    sh 'echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin'
                    sh 'docker push malaksayeb/student-db:1.0.0'
                    sh 'docker push malaksayeb/student-backend:1.0.0'
                    sh 'docker push malaksayeb/student-frontend:1.0.0'
                    sh 'docker push malaksayeb/student-prometheus:1.0.0'
                    sh 'docker push malaksayeb/student-grafana:1.0.0'
                }
            }
        }

        stage('Docker Compose Up') {
            steps {
                sh 'docker compose down || true'
                sh 'docker compose up -d'
            }
        }
        stage('Monitoring') {
            steps {
                sh 'docker compose -f docker-compose.monitoring.yml down || true'
                sh 'docker compose -f docker-compose.monitoring.yml up -d'
            }
        }
    }
}